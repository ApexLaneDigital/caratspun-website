'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, CreditCard, MapPin, Truck, CheckCircle2, Lock, ArrowRight, ShieldCheck } from 'lucide-react';
import { useCart } from '@/components/providers/CartProvider';
import { useAuth } from '@/components/providers/AuthProvider';
import { createOrder } from '@/lib/orders/queries';
import { getUserAddresses } from '@/lib/firebase/addresses';
import { formatPrice } from '@/lib/utils';
import type { Order, OrderItem, ShippingAddress } from '@/types/order';
import Image from 'next/image';
import { toast } from 'sonner';

type CheckoutStep = 'address' | 'shipping' | 'payment';

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, clearCart } = useCart();
  const { user } = useAuth();
  const [step, setStep] = useState<CheckoutStep>('address');
  const [loading, setLoading] = useState(false);
  const [placedOrder, setPlacedOrder] = useState<Order | null>(null);

  // Form states
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
  });

  // Prefill user information if logged in
  useEffect(() => {
    if (user) {
      const names = (user.displayName || '').trim().split(' ');
      const firstName = names[0] || '';
      const lastName = names.slice(1).join(' ') || '';

      setFormData((prev) => ({
        ...prev,
        email: prev.email || user.email || '',
        firstName: prev.firstName || firstName,
        lastName: prev.lastName || lastName,
        phone: prev.phone || user.phoneNumber || '',
      }));

      // Check for saved addresses
      void getUserAddresses(user.uid).then((addresses) => {
        if (addresses && addresses.length > 0) {
          const defaultAddr = addresses.find((a) => a.isDefault) || addresses[0];
          if (defaultAddr) {
            setFormData((prev) => ({
              ...prev,
              firstName: prev.firstName || defaultAddr.firstName,
              lastName: prev.lastName || defaultAddr.lastName,
              phone: prev.phone || defaultAddr.phone,
              address: prev.address || defaultAddr.line1,
              city: prev.city || defaultAddr.city,
              state: prev.state || defaultAddr.state,
              pincode: prev.pincode || defaultAddr.pincode,
            }));
          }
        }
      });
    }
  }, [user]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleAddressSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('shipping');
  };

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('payment');
  };

  // Calculate totals
  const shippingCharge = subtotal > 50000 ? 0 : 500;
  const tax = subtotal * 0.03; // 3% GST on fine jewelry
  const total = subtotal + shippingCharge + tax;

  const handlePayment = async () => {
    setLoading(true);

    try {
      const orderItems: OrderItem[] = items.map((item, idx) => ({
        id: `item_${idx + 1}_${item.productId}`,
        productId: item.productId,
        productName: item.productName,
        productImage: item.productImage,
        size: item.size,
        material: item.material,
        price: item.price,
        quantity: item.quantity,
        totalPrice: item.price * item.quantity,
      }));

      const shippingAddress: ShippingAddress = {
        id: 'addr_' + Math.random().toString(36).substring(2, 9),
        firstName: formData.firstName,
        lastName: formData.lastName,
        line1: formData.address,
        city: formData.city,
        state: formData.state,
        pincode: formData.pincode,
        country: 'India',
        phone: formData.phone,
        isDefault: true,
      };

      const newOrder = await createOrder({
        userId: user ? user.uid : 'guest',
        userEmail: formData.email,
        userPhone: formData.phone,
        items: orderItems,
        subtotal,
        shippingCharge,
        tax,
        total,
        shippingAddress,
        paymentMethod: 'Prepaid Razorpay / UPI',
        giftPackaging: false,
      });

      setPlacedOrder(newOrder);
      clearCart();
      toast.success(`Order #${newOrder.orderNumber} placed successfully!`);
      router.push('/thank-you?orderId=' + newOrder.orderNumber);
    } catch (err) {
      console.error('[checkout] Error processing order:', err);
    } finally {
      setLoading(false);
    }
  };

  if (placedOrder) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center bg-[var(--gc-background)]">
        <div className="w-10 h-10 border-2 border-[var(--gc-gold)] border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-sm text-[var(--gc-text-muted)]">Redirecting to order confirmation...</p>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center bg-[var(--gc-background)]">
        <h1 className="text-2xl font-light text-[var(--gc-text)] mb-4" style={{ fontFamily: 'var(--font-display)' }}>Your bag is empty</h1>
        <p className="text-[var(--gc-text-muted)] text-sm mb-6">Looks like you haven't added anything to your bag yet.</p>
        <Link href="/shop" className="btn-primary px-8">
          Continue Shopping
        </Link>
      </div>
    );
  }


  return (
    <div className="min-h-screen pb-20 bg-[var(--gc-background)]">
      {/* Minimal Header for checkout */}
      <header className="border-b border-[var(--gc-border)] bg-[var(--gc-surface-muted)] py-6">
        <div className="gc-container flex items-center justify-between">
          <Link href="/" className="text-2xl font-medium tracking-[0.1em] uppercase" style={{ fontFamily: 'var(--font-display)', color: 'var(--gc-text)' }}>
            Caratspun
          </Link>
          <Link href="/cart" className="text-xs flex items-center gap-2 text-[var(--gc-text-muted)] hover:text-[var(--gc-gold)] transition-colors">
            <ArrowLeft size={14} /> Back to Bag
          </Link>
        </div>
      </header>

      <div className="gc-container max-w-[1100px] mt-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-12 lg:gap-20">
          
          {/* Left Column - Steps */}
          <div>
            {/* Steps indicator */}
            <div className="flex items-center gap-4 mb-10 text-xs font-[500] uppercase tracking-[0.1em]">
              <div className={`flex items-center gap-2 ${step === 'address' ? 'text-[var(--gc-gold)]' : 'text-[var(--gc-text-muted)]'}`}>
                <MapPin size={14} /> Address
              </div>
              <div className="w-8 h-[1px] bg-[var(--gc-border)]"></div>
              <div className={`flex items-center gap-2 ${step === 'shipping' ? 'text-[var(--gc-gold)]' : 'text-[var(--gc-text-muted)]'}`}>
                <Truck size={14} /> Shipping
              </div>
              <div className="w-8 h-[1px] bg-[var(--gc-border)]"></div>
              <div className={`flex items-center gap-2 ${step === 'payment' ? 'text-[var(--gc-gold)]' : 'text-[var(--gc-text-muted)]'}`}>
                <CreditCard size={14} /> Payment
              </div>
            </div>

            {/* Address Step */}
            {step === 'address' && (
              <form onSubmit={handleAddressSubmit} className="animate-in fade-in">
                <h2 className="text-xl font-light mb-6 text-[var(--gc-text)]" style={{ fontFamily: 'var(--font-display)' }}>Contact & Delivery</h2>
                <div className="space-y-4 mb-8">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs text-[var(--gc-text-muted)] mb-1 block" htmlFor="firstName">First Name</label>
                      <input id="firstName" required value={formData.firstName} onChange={handleInputChange} className="gc-input" type="text" />
                    </div>
                    <div>
                      <label className="text-xs text-[var(--gc-text-muted)] mb-1 block" htmlFor="lastName">Last Name</label>
                      <input id="lastName" required value={formData.lastName} onChange={handleInputChange} className="gc-input" type="text" />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs text-[var(--gc-text-muted)] mb-1 block" htmlFor="email">Email</label>
                    <input id="email" required value={formData.email} onChange={handleInputChange} className="gc-input" type="email" />
                  </div>
                  <div>
                    <label className="text-xs text-[var(--gc-text-muted)] mb-1 block" htmlFor="phone">Phone Number</label>
                    <input id="phone" required value={formData.phone} onChange={handleInputChange} className="gc-input" type="tel" />
                  </div>
                  <div>
                    <label className="text-xs text-[var(--gc-text-muted)] mb-1 block" htmlFor="address">Address</label>
                    <input id="address" required value={formData.address} onChange={handleInputChange} className="gc-input" type="text" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="text-xs text-[var(--gc-text-muted)] mb-1 block" htmlFor="pincode">PIN Code</label>
                      <input id="pincode" required value={formData.pincode} onChange={handleInputChange} className="gc-input" type="text" />
                    </div>
                    <div>
                      <label className="text-xs text-[var(--gc-text-muted)] mb-1 block" htmlFor="city">City</label>
                      <input id="city" required value={formData.city} onChange={handleInputChange} className="gc-input" type="text" />
                    </div>
                    <div>
                      <label className="text-xs text-[var(--gc-text-muted)] mb-1 block" htmlFor="state">State</label>
                      <input id="state" required value={formData.state} onChange={handleInputChange} className="gc-input" type="text" />
                    </div>
                  </div>
                </div>
                <button type="submit" className="btn-primary w-full py-4 text-sm flex items-center justify-center gap-2">
                  Continue to Shipping <ArrowRight size={16} />
                </button>
              </form>
            )}

            {/* Shipping Step */}
            {step === 'shipping' && (
              <form onSubmit={handleShippingSubmit} className="animate-in fade-in slide-in-from-right-4">
                <div className="p-4 border border-[var(--gc-border)] rounded-sm text-sm text-[var(--gc-text-muted)] mb-8 flex justify-between items-center bg-[var(--gc-surface)]">
                  <div>
                    <span className="block mb-1">Contact: {formData.email}</span>
                    <span className="block">Ship to: {formData.address}, {formData.city}, {formData.pincode}</span>
                  </div>
                  <button type="button" onClick={() => setStep('address')} className="text-xs text-[var(--gc-gold)] underline">Change</button>
                </div>

                <h2 className="text-xl font-light mb-6 text-[var(--gc-text)]" style={{ fontFamily: 'var(--font-display)' }}>Shipping Method</h2>
                
                <div className="border border-[var(--gc-border)] rounded-sm divide-y divide-[var(--gc-border)] bg-[var(--gc-surface)] mb-8">
                  <label className="flex items-center justify-between p-4 cursor-pointer hover:bg-[var(--gc-surface-muted)] transition-colors">
                    <div className="flex items-center gap-3">
                      <input type="radio" name="shipping" defaultChecked className="accent-[var(--gc-gold)]" />
                      <div>
                        <p className="text-sm font-[500] text-[var(--gc-text)]">Insured Express Delivery</p>
                        <p className="text-xs text-[var(--gc-text-muted)]">3-5 business days (Discreet, fully insured delivery)</p>
                      </div>
                    </div>
                    <span className="text-sm font-[500] text-[var(--gc-text)]">{shippingCharge === 0 ? 'Free' : formatPrice(shippingCharge)}</span>
                  </label>
                </div>

                <button type="submit" className="btn-primary w-full py-4 text-sm flex items-center justify-center gap-2">
                  Continue to Payment <ArrowRight size={16} />
                </button>
              </form>
            )}

            {/* Payment Step */}
            {step === 'payment' && (
              <div className="animate-in fade-in slide-in-from-right-4">
                <div className="p-4 border border-[var(--gc-border)] rounded-sm text-sm text-[var(--gc-text-muted)] mb-8 bg-[var(--gc-surface)]">
                  <div className="flex justify-between items-center mb-3 pb-3 border-b border-[var(--gc-border)]">
                    <span className="block">Contact: {formData.email}</span>
                    <button type="button" onClick={() => setStep('address')} className="text-xs text-[var(--gc-gold)] underline">Change</button>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="block">Ship to: {formData.address}, {formData.city}, {formData.pincode}</span>
                    <button type="button" onClick={() => setStep('address')} className="text-xs text-[var(--gc-gold)] underline">Change</button>
                  </div>
                </div>

                <h2 className="text-xl font-light mb-6 text-[var(--gc-text)]" style={{ fontFamily: 'var(--font-display)' }}>Payment</h2>
                <p className="text-xs text-[var(--gc-text-muted)] mb-6 flex items-center gap-1.5"><Lock size={12} /> All transactions are encrypted and securely authenticated.</p>
                
                <div className="border border-[var(--gc-border)] rounded-sm p-6 text-center bg-[var(--gc-surface)] mb-8">
                  <CreditCard size={32} className="mx-auto text-[var(--gc-text-muted)] mb-4" strokeWidth={1} />
                  <p className="text-sm text-[var(--gc-text)] mb-2 font-medium">Razorpay Secure Online Checkout</p>
                  <p className="text-xs text-[var(--gc-text-muted)]">UPI, Credit/Debit Cards, NetBanking and Wire Transfer for {formatPrice(total)}.</p>
                </div>

                <button 
                  onClick={handlePayment} 
                  disabled={loading}
                  className={`btn-primary w-full py-4 text-sm flex items-center justify-center gap-2 ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
                >
                  {loading ? 'Confirming Order & Syncing...' : `Complete Order · ${formatPrice(total)}`}
                  {!loading && <ArrowRight size={16} />}
                </button>
              </div>
            )}
          </div>

          {/* Right Column - Order Summary */}
          <div className="bg-[var(--gc-surface-muted)] border border-[var(--gc-border)] rounded-sm p-6 h-fit sticky top-24">
            <h2 className="text-sm font-[500] uppercase tracking-[0.1em] text-[var(--gc-text)] mb-6">Order Summary</h2>
            
            <ul className="space-y-4 mb-6 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
              {items.map(item => (
                <li key={`${item.productId}-${item.size}`} className="flex gap-4">
                  <div className="w-16 h-16 bg-white border border-[var(--gc-border)] shrink-0 overflow-hidden relative">
                    <Image src={item.productImage} alt={item.productName} fill className="object-cover" />
                    <div className="absolute -top-2 -right-2 w-5 h-5 bg-gray-500 text-white text-[10px] flex items-center justify-center rounded-full z-10">
                      {item.quantity}
                    </div>
                  </div>
                  <div className="flex-1 min-w-0 flex flex-col justify-center">
                    <p className="text-sm text-[var(--gc-text)] truncate">{item.productName}</p>
                    <p className="text-xs text-[var(--gc-text-muted)] truncate">{item.material.primaryMetal} {item.size ? `· Size ${item.size}` : ''}</p>
                  </div>
                  <div className="text-sm text-[var(--gc-text)] whitespace-nowrap flex items-center">
                    {formatPrice(item.price * item.quantity)}
                  </div>
                </li>
              ))}
            </ul>

            <div className="space-y-3 pt-6 border-t border-[var(--gc-border)] text-sm text-[var(--gc-text-muted)]">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="text-[var(--gc-text)]">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="text-[var(--gc-text)]">{shippingCharge === 0 ? 'Free' : formatPrice(shippingCharge)}</span>
              </div>
              <div className="flex justify-between">
                <span>Estimated Tax (GST 3%)</span>
                <span className="text-[var(--gc-text)]">{formatPrice(tax)}</span>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-[var(--gc-border)] flex justify-between items-end">
              <span className="text-sm font-[500] uppercase tracking-wide text-[var(--gc-text)]">Total</span>
              <span className="text-2xl font-light text-[var(--gc-text)]" style={{ fontFamily: 'var(--font-display)' }}>
                {formatPrice(total)}
              </span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
