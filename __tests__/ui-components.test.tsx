import { describe, it, expect, beforeEach, afterEach, jest } from '@jest/globals';
import React, { act } from 'react';
import { createRoot, Root } from 'react-dom/client';
import { CookieBanner } from '../components/ui/CookieBanner';
import { StickyMobileCTA } from '../components/layout/StickyMobileCTA';
import { CartContext } from '../components/providers/CartProvider';
import { DiamondStyling } from '../components/home/DiamondStyling';

// Mock Next Link
jest.mock('next/link', () => {
  return function MockLink({ href, children, ...rest }: { href: string; children: React.ReactNode; [key: string]: any }) {
    return <a href={href} {...rest}>{children}</a>;
  };
});

describe('CookieBanner Component', () => {
  let container: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    (globalThis as any).IS_REACT_ACT_ENVIRONMENT = true;
    localStorage.clear();
    container = document.createElement('div');
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => {
      root.unmount();
    });
    container.remove();
    localStorage.clear();
  });

  it('renders cookie banner when consent is not stored', async () => {
    await act(async () => {
      root.render(<CookieBanner />);
    });

    const banner = container.querySelector('[aria-label="Cookie consent"]');
    expect(banner).not.toBeNull();
    expect(container.textContent).toContain('We use cookies to enhance your experience and analyse site traffic');
    const link = container.querySelector('a[href="/privacy-policy"]');
    expect(link).not.toBeNull();
  });

  it('does not render when consent is already accepted', async () => {
    localStorage.setItem('gc_cookie_consent', 'accepted');
    await act(async () => {
      root.render(<CookieBanner />);
    });
    expect(container.querySelector('[aria-label="Cookie consent"]')).toBeNull();
  });

  it('does not render when consent is dismissed', async () => {
    localStorage.setItem('gc_cookie_consent', 'dismissed');
    await act(async () => {
      root.render(<CookieBanner />);
    });
    expect(container.querySelector('[aria-label="Cookie consent"]')).toBeNull();
  });

  it('stores accepted and hides on clicking Accept', async () => {
    await act(async () => {
      root.render(<CookieBanner />);
    });

    const buttons = Array.from(container.querySelectorAll('button'));
    const acceptBtn = buttons.find((b) => b.textContent?.trim() === 'Accept');
    expect(acceptBtn).toBeDefined();

    await act(async () => {
      acceptBtn?.click();
    });

    expect(localStorage.getItem('gc_cookie_consent')).toBe('accepted');
    expect(container.querySelector('[aria-label="Cookie consent"]')).toBeNull();
  });

  it('stores dismissed and hides on clicking close icon', async () => {
    await act(async () => {
      root.render(<CookieBanner />);
    });

    const dismissBtn = container.querySelector('button[aria-label="Dismiss cookie banner"]') as HTMLButtonElement;
    expect(dismissBtn).not.toBeNull();

    await act(async () => {
      dismissBtn.click();
    });

    expect(localStorage.getItem('gc_cookie_consent')).toBe('dismissed');
    expect(container.querySelector('[aria-label="Cookie consent"]')).toBeNull();
  });
});

describe('StickyMobileCTA Component', () => {
  let container: HTMLDivElement;
  let root: Root;
  const mockOpenCart = jest.fn();

  const mockCartValue: any = {
    items: [],
    isHydrated: true,
    isOpen: false,
    itemCount: 3,
    totalItems: 3,
    subtotal: 150000,
    addItem: jest.fn(),
    removeItem: jest.fn(),
    updateQty: jest.fn(),
    clearCart: jest.fn(),
    openCart: mockOpenCart,
    closeCart: jest.fn(),
  };

  const renderWithCart = async (ui: React.ReactElement) => {
    await act(async () => {
      root.render(
        <CartContext.Provider value={mockCartValue}>
          {ui}
        </CartContext.Provider>
      );
    });
  };

  beforeEach(() => {
    (globalThis as any).IS_REACT_ACT_ENVIRONMENT = true;
    mockOpenCart.mockClear();
    Object.defineProperty(window, 'scrollY', { value: 0, writable: true });
    container = document.createElement('div');
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => {
      root.unmount();
    });
    container.remove();
  });

  it('is hidden when scrollY is <= 300px', async () => {
    window.scrollY = 150;
    await renderWithCart(<StickyMobileCTA />);
    expect(container.querySelector('[aria-label="Quick mobile navigation"]')).toBeNull();
  });

  it('appears when scrollY exceeds 300px', async () => {
    window.scrollY = 350;
    await renderWithCart(<StickyMobileCTA />);

    const cta = container.querySelector('[aria-label="Quick mobile navigation"]');
    expect(cta).not.toBeNull();
    const link = container.querySelector('a[href="/shop"]');
    expect(link).not.toBeNull();
    expect(link?.textContent).toContain('Shop Now');
    expect(container.textContent).toContain('3');
  });

  it('toggles visibility dynamically on window scroll events', async () => {
    window.scrollY = 0;
    await renderWithCart(<StickyMobileCTA />);
    expect(container.querySelector('[aria-label="Quick mobile navigation"]')).toBeNull();

    await act(async () => {
      window.scrollY = 450;
      window.dispatchEvent(new Event('scroll'));
    });

    expect(container.querySelector('[aria-label="Quick mobile navigation"]')).not.toBeNull();

    await act(async () => {
      window.scrollY = 100;
      window.dispatchEvent(new Event('scroll'));
    });

    expect(container.querySelector('[aria-label="Quick mobile navigation"]')).toBeNull();
  });

  it('calls openCart when cart button is pressed', async () => {
    window.scrollY = 400;
    await renderWithCart(<StickyMobileCTA />);

    const cartBtn = container.querySelector('button[aria-label*="View cart"]') as HTMLButtonElement;
    expect(cartBtn).not.toBeNull();

    await act(async () => {
      cartBtn.click();
    });

    expect(mockOpenCart).toHaveBeenCalledTimes(1);
  });
});

describe('DiamondStyling carousel', () => {
  let container: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    jest.useFakeTimers();
    (globalThis as any).IS_REACT_ACT_ENVIRONMENT = true;
    container = document.createElement('div');
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => {
      root.unmount();
    });
    container.remove();
    jest.useRealTimers();
  });

  it('renders each photo once and advances to the next slide automatically', async () => {
    await act(async () => {
      root.render(<DiamondStyling />);
    });

    const track = container.querySelector('[aria-label="Diamond styling inspiration"]') as HTMLDivElement;
    Object.defineProperty(track, 'scrollTo', { value: jest.fn() });

    expect(container.querySelectorAll('[aria-roledescription="slide"]')).toHaveLength(5);
    expect(container.querySelector('a[aria-current="true"]')?.getAttribute('href')).toBe('/shop?material=diamond');

    await act(async () => {
      jest.advanceTimersByTime(1500);
    });

    expect(container.querySelector('a[aria-current="true"]')?.getAttribute('href')).toBe('/shop?type=necklaces');
  });

  it('continues rotating while hovered', async () => {
    await act(async () => {
      root.render(<DiamondStyling />);
    });

    const track = container.querySelector('[aria-label="Diamond styling inspiration"]') as HTMLDivElement;
    Object.defineProperty(track, 'scrollTo', { value: jest.fn() });

    await act(async () => {
      track.dispatchEvent(new MouseEvent('mouseover', { bubbles: true }));
      jest.advanceTimersByTime(1500);
    });

    expect(container.querySelector('a[aria-current="true"]')?.getAttribute('href')).toBe('/shop?type=necklaces');
  });
});
