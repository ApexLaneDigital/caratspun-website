'use client';

import { useState } from 'react';
import { getFunctions, httpsCallable } from 'firebase/functions';
import { app } from '@/lib/firebase/client';
import { Check, Copy, ImagePlus, LoaderCircle } from 'lucide-react';

interface UploadSignature {
  cloudName: string;
  apiKey: string;
  timestamp: number;
  folder: string;
  signature: string;
}

interface CloudinaryUploadResult {
  secure_url: string;
  public_id: string;
}

const functions = getFunctions(app, 'asia-south1');
const getUploadSignature = httpsCallable<Record<string, never>, UploadSignature>(
  functions,
  'createCloudinaryUploadSignature',
);

export function CloudinaryImageUploader() {
  const [uploading, setUploading] = useState(false);
  const [imageUrl, setImageUrl] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const uploadImage = async (file?: File) => {
    if (!file) return;
    setMessage('');
    setImageUrl('');
    setCopied(false);

    if (!file.type.startsWith('image/')) {
      setMessage('Choose an image file.');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setMessage('Images must be 10 MB or smaller.');
      return;
    }

    setUploading(true);
    try {
      const { data: signature } = await getUploadSignature({});
      const body = new FormData();
      body.append('file', file);
      body.append('api_key', signature.apiKey);
      body.append('timestamp', String(signature.timestamp));
      body.append('folder', signature.folder);
      body.append('signature', signature.signature);

      const response = await fetch(
        `https://api.cloudinary.com/v1_1/${signature.cloudName}/image/upload`,
        { method: 'POST', body },
      );
      const result = await response.json() as CloudinaryUploadResult & { error?: { message?: string } };
      if (!response.ok || !result.secure_url) {
        throw new Error(result.error?.message || 'Cloudinary could not upload this image.');
      }

      setImageUrl(result.secure_url);
      setMessage(`Uploaded successfully${result.public_id ? ` · ${result.public_id}` : ''}`);
    } catch (error) {
      const code = (error as { code?: string })?.code;
      setMessage(code === 'unauthenticated' || code === 'permission-denied'
        ? 'Sign in with an administrator account to upload images.'
        : (error as Error)?.message || 'Upload failed. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const copyUrl = async () => {
    if (!imageUrl) return;
    await navigator.clipboard.writeText(imageUrl);
    setCopied(true);
  };

  return (
    <section className="mb-8 rounded-lg border border-gray-200 bg-white p-5 shadow-sm" aria-labelledby="cloudinary-upload-heading">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#FAF5EE] text-[#0D47A1]">
            <ImagePlus size={19} />
          </span>
          <div>
            <h2 id="cloudinary-upload-heading" className="font-medium text-gray-900">Upload product image</h2>
            <p className="mt-1 text-sm text-gray-500">Securely upload an image to Cloudinary (up to 10 MB).</p>
          </div>
        </div>
        <label className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-md bg-[#0D47A1] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#6f2022] ${uploading ? 'pointer-events-none opacity-60' : ''}`}>
          {uploading ? <LoaderCircle size={16} className="animate-spin" /> : <ImagePlus size={16} />}
          {uploading ? 'Uploading…' : 'Choose image'}
          <input
            type="file"
            accept="image/*"
            className="sr-only"
            disabled={uploading}
            onChange={(event) => {
              void uploadImage(event.currentTarget.files?.[0]);
              event.currentTarget.value = '';
            }}
          />
        </label>
      </div>

      {message && (
        <p className={`mt-4 text-sm ${imageUrl ? 'text-green-700' : 'text-red-700'}`} role="status">{message}</p>
      )}
      {imageUrl && (
        <div className="mt-3 flex flex-col gap-2 sm:flex-row">
          <a href={imageUrl} target="_blank" rel="noreferrer" className="min-w-0 flex-1 truncate rounded border border-gray-200 bg-gray-50 px-3 py-2 text-sm text-blue-700 underline" title={imageUrl}>
            {imageUrl}
          </a>
          <button type="button" onClick={() => void copyUrl()} className="inline-flex items-center justify-center gap-2 rounded border border-gray-300 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50">
            {copied ? <Check size={15} /> : <Copy size={15} />}
            {copied ? 'Copied' : 'Copy URL'}
          </button>
        </div>
      )}
    </section>
  );
}
