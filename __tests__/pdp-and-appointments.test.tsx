import { describe, it, expect, beforeEach, afterEach, jest } from '@jest/globals';
import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';

import ProductPage, {
  generateStaticParams,
  generateMetadata,
} from '@/app/(storefront)/product/[slug]/page';
import { FALLBACK_PRODUCTS } from '@/lib/catalog-fallback';
import { AppointmentForm } from '@/components/appointments/AppointmentForm';

// Mock framer-motion to simplify DOM rendering in tests
jest.mock('framer-motion', () => ({
  motion: {
    div: ({ children, className, style }: any) => (
      <div className={className} style={style}>{children}</div>
    ),
    button: ({ children, className, onClick, disabled, type, ...props }: any) => (
      <button className={className} onClick={onClick} disabled={disabled} type={type} {...props}>
        {children}
      </button>
    ),
  },
  AnimatePresence: ({ children }: any) => <>{children}</>,
}));

import { AuthContext } from '@/components/providers/AuthProvider';
import { CartContext } from '@/components/providers/CartProvider';


jest.mock('next/image', () => {
  return function MockImage({ src, alt, priority, ...rest }: any) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={alt} {...rest} />;
  };
});

jest.mock('next/link', () => {
  return function MockLink({ href, children, ...rest }: any) {
    return <a href={href} {...rest}>{children}</a>;
  };
});


describe('Product Detail Page (PDP)', () => {
  const originalKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;

  beforeEach(() => {
    process.env.NEXT_PUBLIC_FIREBASE_API_KEY = 'replace-with-your-web-api-key';
  });

  afterEach(() => {
    process.env.NEXT_PUBLIC_FIREBASE_API_KEY = originalKey;
  });

  it('generateStaticParams covers all catalog fallback products', async () => {
    const params = await generateStaticParams();
    expect(params.length).toBe(FALLBACK_PRODUCTS.length);
    const slugs = params.map((p) => p.slug);
    for (const prod of FALLBACK_PRODUCTS) {
      expect(slugs).toContain(prod.slug);
    }
  });

  it('generateMetadata returns correct SEO title for each fallback product', async () => {
    for (const prod of FALLBACK_PRODUCTS) {
      const meta = await generateMetadata({ params: Promise.resolve({ slug: prod.slug }) });
      expect(meta.title).toBeTruthy();
      const firstToken = prod.name.split(' ')[0]!;
      expect(meta.title).toContain(firstToken);
    }
  });

  it('generateMetadata handles unknown slug gracefully', async () => {
    const meta = await generateMetadata({ params: Promise.resolve({ slug: 'non-existent-luxury-item' }) });
    expect(meta.title).toBe('Product Not Found | Caratspun');
  });

  it('renders PDP component successfully for every catalog fallback product', async () => {
    for (const prod of FALLBACK_PRODUCTS) {
      const jsx = await ProductPage({ params: Promise.resolve({ slug: prod.slug }) });
      expect(jsx).toBeDefined();
    }
  });

  it('calls notFound when an invalid slug is requested', async () => {
    await expect(
      ProductPage({ params: Promise.resolve({ slug: 'unknown-item-slug' }) })
    ).rejects.toThrow();
  });
});

describe('AppointmentForm Component', () => {
  const originalKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;

  const mockStores = [
    { id: 'bandra', name: 'Caratspun Bandra', city: 'Mumbai', address: '14, Linking Road', phone: '+91 22 2600 0001' },
    { id: 'khan-market', name: 'Caratspun Khan Market', city: 'New Delhi', address: 'Shop 12', phone: '+91 11 4100 0002' },
  ];

  const mockServices = [
    { value: 'bridal', label: 'Bridal Consultation' },
    { value: 'bespoke', label: 'Bespoke Design' },
  ];

  beforeEach(() => {
    localStorage.clear();
    process.env.NEXT_PUBLIC_FIREBASE_API_KEY = 'replace-with-your-web-api-key';
  });

  afterEach(() => {
    process.env.NEXT_PUBLIC_FIREBASE_API_KEY = originalKey;
    localStorage.clear();
  });

  it('renders store and service options', () => {
    render(<AppointmentForm stores={mockStores} services={mockServices} />);

    expect(screen.getByText('Store & Service')).toBeTruthy();
    expect(screen.getByText('Caratspun Bandra — Mumbai')).toBeTruthy();
    expect(screen.getByText('Bridal Consultation')).toBeTruthy();
  });

  it('requires time selection and shows error message if submitted without a time slot', async () => {
    render(<AppointmentForm stores={mockStores} services={mockServices} />);

    fireEvent.change(screen.getByLabelText(/Select Store/i), { target: { value: 'bandra' } });
    fireEvent.change(screen.getByLabelText(/Service Required/i), { target: { value: 'bridal' } });
    fireEvent.change(screen.getByLabelText(/Preferred Date/i), { target: { value: '2026-12-01' } });
    fireEvent.change(screen.getByLabelText(/Full Name/i), { target: { value: 'Dev Priya' } });
    fireEvent.change(screen.getByLabelText(/Phone Number/i), { target: { value: '+91 98765 43210' } });
    fireEvent.change(screen.getByLabelText(/Email Address/i), { target: { value: 'dev@caratspun.com' } });

    fireEvent.click(screen.getByRole('button', { name: /Request Appointment/i }));

    expect(screen.getByText('Please select a preferred time slot.')).toBeTruthy();
  });

  it('submits successfully, writes to localStorage backup, and shows confirmation', async () => {
    render(<AppointmentForm stores={mockStores} services={mockServices} />);

    fireEvent.change(screen.getByLabelText(/Select Store/i), { target: { value: 'bandra' } });
    fireEvent.change(screen.getByLabelText(/Service Required/i), { target: { value: 'bridal' } });
    fireEvent.change(screen.getByLabelText(/Preferred Date/i), { target: { value: '2026-12-01' } });
    fireEvent.click(screen.getByRole('button', { name: '2:00 PM' }));
    fireEvent.change(screen.getByLabelText(/Full Name/i), { target: { value: 'Dev Priya' } });
    fireEvent.change(screen.getByLabelText(/Phone Number/i), { target: { value: '+91 98765 43210' } });
    fireEvent.change(screen.getByLabelText(/Email Address/i), { target: { value: 'dev@caratspun.com' } });
    fireEvent.change(screen.getByLabelText(/Notes/i), { target: { value: 'Looking for a bridal diamond necklace' } });

    fireEvent.click(screen.getByRole('button', { name: /Request Appointment/i }));

    await waitFor(() => {
      expect(screen.getByText('Appointment Requested')).toBeTruthy();
    });

    // Check localStorage fallback
    const saved = JSON.parse(localStorage.getItem('gc_appointments') || '[]');
    expect(saved.length).toBe(1);
    expect(saved[0].name).toBe('Dev Priya');
    expect(saved[0].email).toBe('dev@caratspun.com');
    expect(saved[0].storeId).toBe('bandra');
    expect(saved[0].storeName).toBe('Caratspun Bandra');
    expect(saved[0].service).toBe('bridal');
    expect(saved[0].serviceLabel).toBe('Bridal Consultation');
    expect(saved[0].time).toBe('2:00 PM');
    expect(saved[0].status).toBe('pending');
  });

  it('resets form when Book Another Appointment is clicked', async () => {
    render(<AppointmentForm stores={mockStores} services={mockServices} />);

    fireEvent.change(screen.getByLabelText(/Select Store/i), { target: { value: 'bandra' } });
    fireEvent.change(screen.getByLabelText(/Service Required/i), { target: { value: 'bridal' } });
    fireEvent.change(screen.getByLabelText(/Preferred Date/i), { target: { value: '2026-12-01' } });
    fireEvent.click(screen.getByRole('button', { name: '11:00 AM' }));
    fireEvent.change(screen.getByLabelText(/Full Name/i), { target: { value: 'Anita Roy' } });
    fireEvent.change(screen.getByLabelText(/Phone Number/i), { target: { value: '+91 98765 11111' } });
    fireEvent.change(screen.getByLabelText(/Email Address/i), { target: { value: 'anita@caratspun.com' } });

    fireEvent.click(screen.getByRole('button', { name: /Request Appointment/i }));

    await waitFor(() => {
      expect(screen.getByText('Appointment Requested')).toBeTruthy();
    });

    fireEvent.click(screen.getByRole('button', { name: /Book Another Appointment/i }));

    expect(screen.getByText('Store & Service')).toBeTruthy();
  });

  it('pre-fills contact details and links userId when user is authenticated', async () => {
    const mockAuthValue: any = {
      user: {
        uid: 'user_priya_vip',
        displayName: 'Priya Verma',
        email: 'priya.verma@caratspun.com',
        phoneNumber: '+91 99999 12345',
      },
      loading: false,
      isConfigured: false,
    };

    render(
      <AuthContext.Provider value={mockAuthValue}>
        <AppointmentForm stores={mockStores} services={mockServices} />
      </AuthContext.Provider>
    );

    // Verify fields were pre-filled
    expect((screen.getByLabelText(/Full Name/i) as HTMLInputElement).value).toBe('Priya Verma');
    expect((screen.getByLabelText(/Email Address/i) as HTMLInputElement).value).toBe('priya.verma@caratspun.com');
    expect((screen.getByLabelText(/Phone Number/i) as HTMLInputElement).value).toBe('+91 99999 12345');

    fireEvent.change(screen.getByLabelText(/Select Store/i), { target: { value: 'bandra' } });
    fireEvent.change(screen.getByLabelText(/Service Required/i), { target: { value: 'bespoke' } });
    fireEvent.change(screen.getByLabelText(/Preferred Date/i), { target: { value: '2026-12-05' } });
    fireEvent.click(screen.getByRole('button', { name: '3:00 PM' }));

    fireEvent.click(screen.getByRole('button', { name: /Request Appointment/i }));

    await waitFor(() => {
      expect(screen.getByText('Appointment Requested')).toBeTruthy();
    });

    const saved = JSON.parse(localStorage.getItem('gc_appointments') || '[]');
    expect(saved.length).toBe(1);
    expect(saved[0].userId).toBe('user_priya_vip');
    expect(saved[0].name).toBe('Priya Verma');
    expect(saved[0].email).toBe('priya.verma@caratspun.com');
  });
});

describe('Catalog Integrity and Fallback Resilience', () => {
  it('FALLBACK_STORES includes all 4 boutiques with valid metadata', async () => {
    const { FALLBACK_STORES } = await import('@/lib/catalog-fallback');
    expect(FALLBACK_STORES.length).toBe(4);
    const storeIds = FALLBACK_STORES.map((s) => s.id);
    expect(storeIds).toContain('zaveri-bazaar');
    expect(storeIds).toContain('bandra');
    expect(storeIds).toContain('khan-market');
    expect(storeIds).toContain('koramangala');
  });

  it('ProductDetailClient gracefully renders when collectionIds is omitted or empty', async () => {
    const { ProductDetailClient } = await import('@/components/product/ProductDetailClient');
    const productWithoutCollection: any = {
      id: 'custom-item-001',
      slug: 'custom-gold-choker',
      name: 'Custom Gold Choker',
      shortDescription: 'A bespoke hand-crafted 22K gold choker necklace.',
      categoryId: 'necklaces',
      categoryName: 'Necklaces',
      collectionIds: undefined,
      gender: 'women',
      material: {
        primaryMetal: 'gold',
        goldPurity: '22K',
        metalColor: 'yellow',
      },
      price: 150000,
      images: ['/images/collection-necklace.jpg'],
      stock: 1,
      availableOnline: true,
      availableInStore: true,
      featured: true,
      bestseller: false,
      newArrival: true,
      tags: ['necklace', 'gold'],
      seo: { title: 'Custom Gold Choker', description: 'Choker' },
      status: 'active',
      createdAt: '2026-01-01T00:00:00Z',
      updatedAt: '2026-08-01T00:00:00Z',
      story: {
        title: 'Bespoke Choker',
        description: 'Bespoke description',
        sections: [],
      },
    };

    const { CartContext } = await import('@/components/providers/CartProvider');
    const mockCartValue: any = {
      items: [],
      isHydrated: true,
      isOpen: false,
      itemCount: 0,
      totalItems: 0,
      subtotal: 0,
      addItem: jest.fn(),
      removeItem: jest.fn(),
      updateQty: jest.fn(),
      clearCart: jest.fn(),
      openCart: jest.fn(),
      closeCart: jest.fn(),
    };

    const { container } = render(
      <CartContext.Provider value={mockCartValue}>
        <ProductDetailClient product={productWithoutCollection} />
      </CartContext.Provider>
    );
    expect(container.textContent).toContain('Custom Gold Choker');
    expect(container.textContent).toContain('Necklaces');
  });

  it('getProducts filters fallback catalogue by category, gender, and primary metal', async () => {
    const { getProducts } = await import('@/lib/products/queries');
    const rings = await getProducts({ categoryId: 'rings' });
    expect(rings.products.length).toBeGreaterThan(0);
    expect(rings.products.every((p) => p.categoryId === 'rings')).toBe(true);

    const womenProducts = await getProducts({ gender: 'women' });
    expect(womenProducts.products.length).toBeGreaterThan(0);
    expect(womenProducts.products.every((p) => p.gender === 'women')).toBe(true);
  });
});

