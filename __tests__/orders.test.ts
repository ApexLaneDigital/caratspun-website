import { describe, it, expect, beforeEach, afterEach } from '@jest/globals';
import { createOrder, getUserOrders, getOrderById, getAllOrders } from '../lib/orders/queries';
import {
  getUserAddresses,
  saveUserAddress,
  deleteUserAddress,
  setDefaultUserAddress,
} from '../lib/firebase/addresses';
import type { CreateOrderInput } from '../lib/orders/queries';

describe('Caratspun Orders & Addresses System', () => {
  const originalKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;

  beforeEach(() => {
    localStorage.clear();
    process.env.NEXT_PUBLIC_FIREBASE_API_KEY = 'replace-with-your-web-api-key';
  });

  afterEach(() => {
    process.env.NEXT_PUBLIC_FIREBASE_API_KEY = originalKey;
    localStorage.clear();
  });

  const sampleOrderInput: CreateOrderInput = {
    userId: 'user_test_123',
    userEmail: 'Client@caratspun.com',
    userPhone: '+91 9876543210',
    items: [
      {
        id: 'item_1',
        productId: 'aurelia-ring-001',
        productName: 'Aurelia Solitaire Ring',
        productImage: '/images/hero-ring.jpg',
        size: undefined, // Test undefined sanitization
        material: {
          primaryMetal: 'gold',
          goldPurity: '18K',
          metalColor: 'yellow',
          metalWeight: 3.8,
        },
        price: 68500,
        quantity: 1,
        totalPrice: 68500,
      },
    ],
    subtotal: 68500,
    shippingCharge: 0,
    tax: 2055,
    total: 70555,
    shippingAddress: {
      id: 'addr_test_1',
      firstName: 'Priya',
      lastName: 'Sharma',
      line1: '42 Marine Drive',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400020',
      country: 'India',
      phone: '+91 9876543210',
      isDefault: true,
    },
  };

  describe('createOrder and getUserOrders', () => {
    it('creates an order with formatted orderNumber, customerEmail and valid fields', async () => {
      const order = await createOrder(sampleOrderInput);

      expect(order).toBeDefined();
      expect(order.id).toMatch(/^ord_/);
      expect(order.orderNumber).toMatch(/^GC-20\d\d-\d{6}$/);
      expect(order.userId).toBe('user_test_123');
      expect(order.userEmail).toBe('client@caratspun.com');
      expect((order as any).customerEmail).toBe('client@caratspun.com');
      expect(order.total).toBe(70555);
      expect(order.items.length).toBe(1);
      expect(order.items[0]?.size).toBeUndefined();
      expect(order.status).toBe('confirmed');
      expect(order.paymentStatus).toBe('paid');
    });

    it('retrieves orders for the user via getUserOrders by userId and userEmail', async () => {
      const created = await createOrder(sampleOrderInput);
      const orders = await getUserOrders('user_test_123', 'client@caratspun.com');

      expect(orders.length).toBeGreaterThanOrEqual(1);
      const found = orders.find((o) => o.id === created.id);
      expect(found).toBeDefined();
      expect(found?.orderNumber).toBe(created.orderNumber);
    });

    it('retrieves guest orders by customerEmail when user registers or logs in', async () => {
      const guestOrderInput: CreateOrderInput = {
        ...sampleOrderInput,
        userId: 'guest',
        userEmail: 'guest.shopper@example.com',
      };
      const guestOrder = await createOrder(guestOrderInput);
      expect(guestOrder.userId).toBe('guest');

      // Retrieve by customer email
      const orders = await getUserOrders('new_user_456', 'guest.shopper@example.com');
      expect(orders.length).toBeGreaterThanOrEqual(1);
      const found = orders.find((o) => o.id === guestOrder.id);
      expect(found).toBeDefined();
      expect(found?.orderNumber).toBe(guestOrder.orderNumber);
    });

    it('finds order by ID or orderNumber via getOrderById', async () => {
      const created = await createOrder(sampleOrderInput);
      const byId = await getOrderById(created.id);
      expect(byId).not.toBeNull();
      expect(byId?.id).toBe(created.id);

      const byNumber = await getOrderById(created.orderNumber);
      expect(byNumber).not.toBeNull();
      expect(byNumber?.orderNumber).toBe(created.orderNumber);
    });

    it('retrieves all orders for admin dashboard via getAllOrders', async () => {
      const created = await createOrder(sampleOrderInput);
      const all = await getAllOrders();
      expect(all.length).toBeGreaterThanOrEqual(1);
      const found = all.find((o) => o.id === created.id);
      expect(found).toBeDefined();
    });
  });

  describe('Address Management', () => {
    it('saves a user address and sets it as default if first', async () => {
      const addresses = await saveUserAddress('user_test_123', {
        firstName: 'Priya',
        lastName: 'Sharma',
        line1: 'Flat 101, Sea View Apartments',
        city: 'Mumbai',
        state: 'Maharashtra',
        pincode: '400001',
        country: 'India',
        phone: '+91 9876543210',
        isDefault: false,
      });

      expect(addresses.length).toBe(1);
      expect(addresses[0]?.isDefault).toBe(true);
      expect(addresses[0]?.city).toBe('Mumbai');
    });

    it('manages multiple addresses and toggles default properly', async () => {
      await saveUserAddress('user_test_123', {
        label: 'Home',
        firstName: 'Priya',
        lastName: 'Sharma',
        line1: 'Address 1',
        city: 'Mumbai',
        state: 'Maharashtra',
        pincode: '400001',
        country: 'India',
        phone: '+91 9876543210',
        isDefault: true,
      });

      const addresses = await saveUserAddress('user_test_123', {
        label: 'Office',
        firstName: 'Priya',
        lastName: 'Sharma',
        line1: 'Address 2',
        city: 'Mumbai',
        state: 'Maharashtra',
        pincode: '400051',
        country: 'India',
        phone: '+91 9876543210',
        isDefault: true,
      });

      expect(addresses.length).toBe(2);
      const office = addresses.find((a) => a.label === 'Office');
      const home = addresses.find((a) => a.label === 'Home');
      expect(office?.isDefault).toBe(true);
      expect(home?.isDefault).toBe(false);
    });

    it('deletes an address and keeps default state consistent', async () => {
      const list1 = await saveUserAddress('user_test_123', {
        label: 'Home',
        firstName: 'Priya',
        lastName: 'Sharma',
        line1: 'Address 1',
        city: 'Mumbai',
        state: 'Maharashtra',
        pincode: '400001',
        country: 'India',
        phone: '+91 9876543210',
        isDefault: true,
      });

      await saveUserAddress('user_test_123', {
        label: 'Office',
        firstName: 'Priya',
        lastName: 'Sharma',
        line1: 'Address 2',
        city: 'Mumbai',
        state: 'Maharashtra',
        pincode: '400051',
        country: 'India',
        phone: '+91 9876543210',
        isDefault: false,
      });

      const remaining = await deleteUserAddress('user_test_123', list1[0]!.id);
      expect(remaining.length).toBe(1);
      expect(remaining[0]?.isDefault).toBe(true);
    });
  });
});
