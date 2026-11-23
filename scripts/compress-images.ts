import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

async function compressImages() {
  const imagesDir = path.join(process.cwd(), 'public', 'images');

  if (!fs.existsSync(imagesDir)) {
    console.error(`Images directory does not exist: ${imagesDir}`);
    process.exit(1);
  }

  const files = fs.readdirSync(imagesDir);
  console.log(`Found ${files.length} items in ${imagesDir}`);

  let totalBeforeBytes = 0;
  let totalAfterBytes = 0;

  for (const file of files) {
    const filePath = path.join(imagesDir, file);
    const stat = fs.statSync(filePath);

    if (!stat.isFile()) continue;

    const ext = path.extname(file).toLowerCase();
    const beforeSize = stat.size;
    totalBeforeBytes += beforeSize;

    const tempFilePath = path.join(imagesDir, `temp-${file}`);

    try {
      if (ext === '.jpg' || ext === '.jpeg') {
        const metadata = await sharp(filePath).metadata();
        let pipeline = sharp(filePath);

        if (metadata.width && metadata.width > 1920) {
          pipeline = pipeline.resize({ width: 1920, withoutEnlargement: true });
        }

        await pipeline.jpeg({ quality: 80 }).toFile(tempFilePath);

        fs.unlinkSync(filePath);
        fs.renameSync(tempFilePath, filePath);

        const afterStat = fs.statSync(filePath);
        const afterSize = afterStat.size;
        totalAfterBytes += afterSize;

        const savingsPercent = (((beforeSize - afterSize) / beforeSize) * 100).toFixed(1);
        console.log(
          `✓ ${file}: ${(beforeSize / 1024).toFixed(1)} KB -> ${(afterSize / 1024).toFixed(1)} KB (${savingsPercent}% saved)`
        );
      } else if (ext === '.png') {
        await sharp(filePath).png({ quality: 80 }).toFile(tempFilePath);

        fs.unlinkSync(filePath);
        fs.renameSync(tempFilePath, filePath);

        const afterStat = fs.statSync(filePath);
        const afterSize = afterStat.size;
        totalAfterBytes += afterSize;

        const savingsPercent = (((beforeSize - afterSize) / beforeSize) * 100).toFixed(1);
        console.log(
          `✓ ${file}: ${(beforeSize / 1024).toFixed(1)} KB -> ${(afterSize / 1024).toFixed(1)} KB (${savingsPercent}% saved)`
        );
      } else {
        totalAfterBytes += beforeSize;
        console.log(`- ${file}: skipped (${ext} not targeted)`);
      }
    } catch (err) {
      if (fs.existsSync(tempFilePath)) {
        try {
          fs.unlinkSync(tempFilePath);
        } catch {
          // ignore cleanup error
        }
      }
      console.error(`Error processing ${file}:`, err);
      totalAfterBytes += beforeSize;
    }
  }

  const totalSavedKB = ((totalBeforeBytes - totalAfterBytes) / 1024).toFixed(1);
  const totalPercent = (((totalBeforeBytes - totalAfterBytes) / totalBeforeBytes) * 100).toFixed(1);

  console.log('\n--- Compression Summary ---');
  console.log(`Total Before: ${(totalBeforeBytes / 1024).toFixed(1)} KB`);
  console.log(`Total After:  ${(totalAfterBytes / 1024).toFixed(1)} KB`);
  console.log(`Total Saved:  ${totalSavedKB} KB (${totalPercent}%)`);
}

compressImages().catch((err) => {
  console.error('Fatal compression failure:', err);
  process.exit(1);
});
