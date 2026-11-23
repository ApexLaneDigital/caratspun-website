'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { MapPin, Plus, Trash2, CheckCircle2, ArrowRight, X } from 'lucide-react';
import { useAuth } from '@/components/providers/AuthProvider';
import {
  getUserAddresses,
  saveUserAddress,
  deleteUserAddress,
  setDefaultUserAddress,
} from '@/lib/firebase/addresses';
import type { Address } from '@/types/user';

export default function AccountAddressesPage() {
  const { user, loading: authLoading } = useAuth();
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [saving, setSaving] = useState(false);

  // Form state for adding/editing address
  const [formData, setFormData] = useState({
    label: 'Home',
    firstName: '',
    lastName: '',
    phone: '',
    line1: '',
    line2: '',
    city: '',
    state: '',
    pincode: '',
    country: 'India',
    isDefault: false,
  });

  useEffect(() => {
    async function loadAddresses() {
      if (!user) {
        setLoading(false);
        return;
      }
      setLoading(true);
      try {
        const list = await getUserAddresses(user.uid);
        setAddresses(list);
      } catch (err) {
        console.error('[addresses] Failed to load addresses:', err);
      } finally {
        setLoading(false);
      }
    }

    if (!authLoading) {
      void loadAddresses();
    }
  }, [user, authLoading]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const target = e.target;
    const value =
      target.type === 'checkbox'
        ? (target as HTMLInputElement).checked
        : target.value;
    setFormData({ ...formData, [target.name]: value });
  };

  const handleSaveAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setSaving(true);
    try {
      const updated = await saveUserAddress(user.uid, {
        label: formData.label,
        firstName: formData.firstName,
        lastName: formData.lastName,
        phone: formData.phone,
        line1: formData.line1,
        line2: formData.line2,
        city: formData.city,
        state: formData.state,
        pincode: formData.pincode,
        country: formData.country,
        isDefault: formData.isDefault,
      });
      setAddresses(updated);
      setShowAddModal(false);
      setFormData({
        label: 'Home',
        firstName: '',
        lastName: '',
        phone: '',
        line1: '',
        line2: '',
        city: '',
        state: '',
        pincode: '',
        country: 'India',
        isDefault: false,
      });
    } catch (err) {
      console.error('[addresses] Error saving address:', err);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!user) return;
    if (confirm('Are you sure you want to remove this delivery address?')) {
      const updated = await deleteUserAddress(user.uid, id);
      setAddresses(updated);
    }
  };

  const handleSetDefault = async (id: string) => {
    if (!user) return;
    const updated = await setDefaultUserAddress(user.uid, id);
    setAddresses(updated);
  };

  return (
    <div className="animate-in fade-in duration-500">
      <div className="mb-10 border-b border-[var(--gc-border)] pb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-light text-[var(--gc-text)] mb-2" style={{ fontFamily: 'var(--font-display)' }}>
            Saved Addresses
          </h2>
          <p className="text-[var(--gc-text-muted)] text-sm">
            Manage your delivery and billing addresses for discreet, insured white-glove shipping.
          </p>
        </div>

        {user && (
          <button
            onClick={() => setShowAddModal(true)}
            className="btn-primary inline-flex items-center gap-2 text-xs"
          >
            <Plus size={14} />
            Add New Address
          </button>
        )}
      </div>

      {/* Guest unauthenticated state */}
      {!authLoading && !user && (
        <div className="py-16 px-6 text-center border border-dashed border-[var(--gc-border)] bg-[var(--gc-surface-muted)] rounded-sm">
          <MapPin size={36} strokeWidth={1} className="text-[var(--gc-text-muted)] mb-4 mx-auto" />
          <h3 className="text-xl font-light text-[var(--gc-text)] mb-2" style={{ fontFamily: 'var(--font-display)' }}>
            Sign In to Manage Addresses
          </h3>
          <p className="text-sm text-[var(--gc-text-muted)] max-w-[420px] mx-auto mb-6">
            Please log in to your account to view and manage your saved addresses across your orders.
          </p>
          <Link href="/login?redirect=/account/addresses" className="btn-primary inline-flex items-center gap-2">
            Sign In
            <ArrowRight size={14} />
          </Link>
        </div>
      )}

      {/* Loading Skeleton */}
      {(authLoading || loading) && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[1, 2].map((i) => (
            <div key={i} className="border border-[var(--gc-border)] bg-[var(--gc-surface)] p-6 rounded-sm animate-pulse space-y-4">
              <div className="h-4 bg-stone-200 w-24 rounded"></div>
              <div className="h-4 bg-stone-200 w-48 rounded"></div>
              <div className="h-3 bg-stone-200 w-36 rounded"></div>
            </div>
          ))}
        </div>
      )}

      {/* Empty State */}
      {!loading && user && addresses.length === 0 && (
        <div className="py-20 flex flex-col items-center justify-center text-center border border-dashed border-[var(--gc-border)] bg-[var(--gc-surface-muted)] rounded-sm">
          <MapPin size={36} strokeWidth={1} className="text-[var(--gc-text-muted)] mb-4" />
          <h3 className="text-xl font-light text-[var(--gc-text)] mb-2" style={{ fontFamily: 'var(--font-display)' }}>
            No addresses saved
          </h3>
          <p className="text-sm text-[var(--gc-text-muted)] max-w-[360px] mx-auto mb-8">
            You don't have any saved delivery addresses on file. Add one below for seamless one-click checkout.
          </p>
          <button
            type="button"
            onClick={() => setShowAddModal(true)}
            className="btn-secondary inline-flex items-center gap-2"
          >
            <Plus size={14} />
            Add New Address
          </button>
        </div>
      )}

      {/* Addresses Grid */}
      {!loading && user && addresses.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {addresses.map((address) => (
            <div
              key={address.id}
              className={`border rounded-sm p-6 relative transition-all ${
                address.isDefault
                  ? 'border-[var(--gc-gold)] bg-[var(--gc-surface)] shadow-xs'
                  : 'border-[var(--gc-border)] bg-[var(--gc-surface)] hover:border-stone-400'
              }`}
            >
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[var(--gc-text)] bg-stone-100 px-2 py-0.5 rounded">
                    {address.label || 'Delivery'}
                  </span>
                  {address.isDefault && (
                    <span className="text-[11px] font-medium text-[var(--gc-gold)] bg-amber-50 px-2 py-0.5 rounded border border-amber-200/60 flex items-center gap-1">
                      <CheckCircle2 size={11} /> Default
                    </span>
                  )}
                </div>

                <button
                  onClick={() => handleDelete(address.id)}
                  className="text-stone-400 hover:text-red-500 transition-colors p-1"
                  aria-label="Delete address"
                >
                  <Trash2 size={15} />
                </button>
              </div>

              <h4 className="font-medium text-sm text-[var(--gc-text)] mb-1">
                {address.firstName} {address.lastName}
              </h4>
              <p className="text-xs text-[var(--gc-text-muted)] leading-relaxed mb-4">
                {address.line1}
                {address.line2 ? `, ${address.line2}` : ''}
                <br />
                {address.city}, {address.state} — {address.pincode}
                <br />
                {address.country}
                <br />
                Phone: {address.phone}
              </p>

              {!address.isDefault && (
                <button
                  onClick={() => handleSetDefault(address.id)}
                  className="text-xs text-[var(--gc-gold)] hover:underline font-medium"
                >
                  Set as default
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Add Address Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[var(--gc-surface)] border border-[var(--gc-border)] max-w-[500px] w-full p-6 rounded-sm shadow-xl animate-in zoom-in-95">
            <div className="flex justify-between items-center pb-4 mb-4 border-b border-[var(--gc-border)]">
              <h3 className="text-lg font-medium text-[var(--gc-text)]" style={{ fontFamily: 'var(--font-display)' }}>
                Add New Delivery Address
              </h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-[var(--gc-text-muted)] hover:text-[var(--gc-text)]"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSaveAddress} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block mb-1 text-[var(--gc-text-muted)]">Address Label</label>
                  <select
                    name="label"
                    value={formData.label}
                    onChange={handleInputChange}
                    className="gc-input"
                  >
                    <option value="Home">Home</option>
                    <option value="Office">Office</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block mb-1 text-[var(--gc-text-muted)]">Phone Number</label>
                  <input
                    required
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="gc-input"
                    type="tel"
                    placeholder="+91"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block mb-1 text-[var(--gc-text-muted)]">First Name</label>
                  <input
                    required
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    className="gc-input"
                  />
                </div>
                <div>
                  <label className="block mb-1 text-[var(--gc-text-muted)]">Last Name</label>
                  <input
                    required
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    className="gc-input"
                  />
                </div>
              </div>

              <div>
                <label className="block mb-1 text-[var(--gc-text-muted)]">Street Address / House No.</label>
                <input
                  required
                  name="line1"
                  value={formData.line1}
                  onChange={handleInputChange}
                  className="gc-input"
                />
              </div>

              <div>
                <label className="block mb-1 text-[var(--gc-text-muted)]">Apartment, Suite, Landmark (Optional)</label>
                <input
                  name="line2"
                  value={formData.line2}
                  onChange={handleInputChange}
                  className="gc-input"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block mb-1 text-[var(--gc-text-muted)]">PIN Code</label>
                  <input
                    required
                    name="pincode"
                    value={formData.pincode}
                    onChange={handleInputChange}
                    className="gc-input"
                  />
                </div>
                <div>
                  <label className="block mb-1 text-[var(--gc-text-muted)]">City</label>
                  <input
                    required
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    className="gc-input"
                  />
                </div>
                <div>
                  <label className="block mb-1 text-[var(--gc-text-muted)]">State</label>
                  <input
                    required
                    name="state"
                    value={formData.state}
                    onChange={handleInputChange}
                    className="gc-input"
                  />
                </div>
              </div>

              <div className="pt-2 flex items-center gap-2">
                <input
                  type="checkbox"
                  id="isDefault"
                  name="isDefault"
                  checked={formData.isDefault}
                  onChange={handleInputChange}
                  className="accent-[var(--gc-gold)]"
                />
                <label htmlFor="isDefault" className="text-[var(--gc-text)] cursor-pointer">
                  Set as default delivery address
                </label>
              </div>

              <div className="pt-4 flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="btn-secondary flex-1 py-2.5 text-xs text-center"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="btn-primary flex-1 py-2.5 text-xs text-center"
                >
                  {saving ? 'Saving...' : 'Save Address'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
