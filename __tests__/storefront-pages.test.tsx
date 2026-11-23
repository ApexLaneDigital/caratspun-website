import { describe, it, expect } from '@jest/globals';
import React from 'react';

// Import page components and metadata
import ThankYouPage, { metadata as thankYouMetadata } from '../app/(storefront)/thank-you/page';
import { ThankYouClient } from '../app/(storefront)/thank-you/ThankYouClient';
import PrivacyPolicyPage, { metadata as privacyMetadata } from '../app/(storefront)/privacy-policy/page';
import TermsAndConditionsPage, { metadata as termsMetadata } from '../app/(storefront)/terms/page';

function extractText(node: any): string {
  if (!node) return '';
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(extractText).join(' ');
  if (node.props) {
    return extractText(node.props.children);
  }
  return '';
}

function findNodesWithProp(node: any, propName: string, propValue?: any): any[] {
  const matches: any[] = [];
  if (!node) return matches;
  if (node.props) {
    if (propName in node.props) {
      if (propValue === undefined || node.props[propName] === propValue) {
        matches.push(node);
      }
    }
    if (Array.isArray(node.props.children)) {
      for (const child of node.props.children) {
        matches.push(...findNodesWithProp(child, propName, propValue));
      }
    } else if (node.props.children) {
      matches.push(...findNodesWithProp(node.props.children, propName, propValue));
    }
  }
  if (Array.isArray(node)) {
    for (const item of node) {
      matches.push(...findNodesWithProp(item, propName, propValue));
    }
  }
  return matches;
}

describe('Thank You Confirmation Page', () => {
  it('exports correct metadata title matching brand requirement', () => {
    expect(thankYouMetadata.title).toBe('Order Confirmed | Caratspun');
  });

  it('renders ThankYouClient with a given orderId', () => {
    const tree = ThankYouClient({ initialOrderId: 'GC-2026-8888' });
    const text = extractText(tree);

    expect(text).toContain('Thank You for Your Order');
    expect(text).toContain('#GC-2026-8888');
    expect(text).toContain('Estimated delivery:');
    expect(text).toContain('4–6 business days');
    expect(text).toContain('What happens next?');
    expect(text).toContain('Processing');
    expect(text).toContain('Quality Check');
    expect(text).toContain('Shipped');
    expect(text).toContain('Continue Shopping');
    expect(text).toContain('Track Order');

    const shopLinks = findNodesWithProp(tree, 'href', '/shop');
    expect(shopLinks.length).toBeGreaterThan(0);

    const orderLinks = findNodesWithProp(tree, 'href', '/account/orders');
    expect(orderLinks.length).toBeGreaterThan(0);
  });

  it('does not double prefix if orderId already starts with #', () => {
    const tree = ThankYouClient({ initialOrderId: '#GC-9999' });
    const text = extractText(tree);
    expect(text).toContain('#GC-9999');
    expect(text).not.toContain('##GC-9999');
  });

  it('falls back gracefully when orderId is missing or null', () => {
    const tree = ThankYouClient({ initialOrderId: null });
    const text = extractText(tree);
    expect(text).toContain('Thank You for Your Order');
    expect(text).toContain('Your order has been placed and is confirmed.');
  });

  it('falls back gracefully when orderId is whitespace only', () => {
    const tree = ThankYouClient({ initialOrderId: '   ' });
    const text = extractText(tree);
    expect(text).toContain('Your order has been placed and is confirmed.');
  });

  it('renders Suspense wrapped server component with fallback', () => {
    const page = ThankYouPage();
    expect(page.type).toBe(React.Suspense);
    expect(page.props.fallback).toBeDefined();
    const fallbackText = extractText(page.props.fallback);
    expect(fallbackText).toContain('Loading Confirmation...');
  });
});

describe('Privacy Policy Page', () => {
  it('exports correct metadata title', () => {
    expect(privacyMetadata.title).toBe('Privacy Policy | Caratspun');
  });

  it('renders header banner, October 2026 timestamp, and all 10 legal sections', () => {
    const tree = PrivacyPolicyPage();
    const text = extractText(tree);

    expect(text).toContain('Privacy Policy');
    expect(text).toContain('October 2026');

    // Verify sections
    expect(text).toContain('Introduction');
    expect(text).toContain('Information We Collect');
    expect(text).toContain('How We Use Your Information');
    expect(text).toContain('Cookies and Tracking');
    expect(text).toContain('Data Storage & Sovereign Security');
    expect(text).toContain('Third-Party Service Providers');
    expect(text).toContain('Your Rights');
    expect(text).toContain("Children's Privacy");
    expect(text).toContain('Changes to This Policy');
    expect(text).toContain('Contact Us');

    // Verify required entities and contact details
    expect(text).toContain('Firebase Firestore');
    expect(text).toContain('Google Cloud India');
    expect(text).toContain('Razorpay Software Pvt. Ltd.');
    expect(text).toContain('Google Analytics');
    expect(text).toContain('123 Jewellers Quarter, Mumbai, Maharashtra 400001');
    expect(text).toContain('contact@caratspun.com');
    expect(text).toContain('+91-98765-43210');

    // Verify anchor section IDs
    const sectionIds = [
      'introduction',
      'information-we-collect',
      'how-we-use-information',
      'cookies-and-tracking',
      'data-storage',
      'third-party-services',
      'your-rights',
      'childrens-privacy',
      'changes-to-policy',
      'contact-us',
    ];
    for (const id of sectionIds) {
      const matchingSection = findNodesWithProp(tree, 'id', id);
      expect(matchingSection.length).toBeGreaterThan(0);
    }
  });
});

describe('Terms & Conditions Page', () => {
  it('exports correct metadata title', () => {
    expect(termsMetadata.title).toBe('Terms & Conditions | Caratspun');
  });

  it('renders header banner, October 2026, and all 11 contractual sections', () => {
    const tree = TermsAndConditionsPage();
    const text = extractText(tree);

    expect(text).toContain('Terms & Conditions');
    expect(text).toContain('October 2026');

    // Verify sections
    expect(text).toContain('Acceptance of Terms');
    expect(text).toContain('Products and Pricing');
    expect(text).toContain('Orders and Payment Processing');
    expect(text).toContain('Shipping and Delivery');
    expect(text).toContain('Returns and Exchange');
    expect(text).toContain('Product Authenticity & Certification');
    expect(text).toContain('Jewellery Care');
    expect(text).toContain('Intellectual Property');
    expect(text).toContain('Limitation of Liability');
    expect(text).toContain('Governing Law and Jurisdiction');
    expect(text).toContain('Contact Information');

    // Verify required business and legal assurances
    expect(text).toContain('BIS Hallmarked Gold');
    expect(text).toContain('GIA / IGI Certified Diamonds');
    expect(text).toContain('7-Day No-Questions-Asked Return Policy');
    expect(text).toContain('Mumbai, Maharashtra');

    // Verify links to privacy policy
    const privacyLinks = findNodesWithProp(tree, 'href', '/privacy-policy');
    expect(privacyLinks.length).toBeGreaterThan(0);

    // Verify anchor section IDs
    const sectionIds = [
      'acceptance',
      'products-pricing',
      'orders-payment',
      'shipping-delivery',
      'returns-exchange',
      'product-authenticity',
      'jewellery-care',
      'intellectual-property',
      'limitation-liability',
      'governing-law',
      'contact',
    ];
    for (const id of sectionIds) {
      const matchingSection = findNodesWithProp(tree, 'id', id);
      expect(matchingSection.length).toBeGreaterThan(0);
    }
  });
});
