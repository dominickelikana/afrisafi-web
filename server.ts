import express, { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import dotenv from 'dotenv';
import { INITIAL_PRODUCTS, SAMPLE_REVIEWS, TANZANIA_REGIONS } from './src/data/initialData.js';
import { Order, PaymentTransaction, Product, ProductVariant } from './src/types.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// In-Memory persistent store for Products, Orders, Payments, Reviews
let productsStore: Product[] = [...INITIAL_PRODUCTS];
let ordersStore: Order[] = [
  {
    id: 'ord-1001',
    orderNumber: 'AFR-2026-8942',
    customer: {
      fullName: 'Amina Kassim',
      phoneNumber: '0754123456',
      email: 'amina@example.com',
      deliveryAddress: 'House 42, Haile Selassie Rd, Oysterbay',
      region: 'Dar es Salaam (Kinondoni, Ilala, Temeke, Ubungo, Kigamboni)',
    },
    items: [
      {
        id: 'item-101',
        orderId: 'ord-1001',
        productName: 'Zanzibar Lemongrass & Aloe Hand Wash',
        volumeMl: 5000,
        unitPriceTzs: 65000,
        quantity: 1,
        totalPriceTzs: 65000,
        productImage: 'https://images.unsplash.com/photo-1607006344380-b6775a0824a7?q=80&w=800&auto=format&fit=crop',
      },
      {
        id: 'item-102',
        orderId: 'ord-1001',
        productName: 'MajiSafi Citrus Degreasing Dishwashing Liquid',
        volumeMl: 1000,
        unitPriceTzs: 9500,
        quantity: 2,
        totalPriceTzs: 19000,
        productImage: 'https://images.unsplash.com/photo-1585421514284-efb74c2b69ba?q=80&w=800&auto=format&fit=crop',
      }
    ],
    subtotalTzs: 84000,
    deliveryFeeTzs: 4000,
    discountTzs: 0,
    totalTzs: 88000,
    paymentMethod: 'mpesa',
    paymentStatus: 'SUCCESS',
    paymentReference: 'SEL-MP8920149',
    orderStatus: 'delivered',
    createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
    updatedAt: new Date(Date.now() - 86400000 * 1).toISOString(),
  },
  {
    id: 'ord-1002',
    orderNumber: 'AFR-2026-9104',
    customer: {
      fullName: 'Juma Hassan',
      phoneNumber: '0713987654',
      email: 'juma@cafetanzania.co.tz',
      deliveryAddress: 'Plot 18, Clock Tower area',
      region: 'Arusha & Moshi',
    },
    items: [
      {
        id: 'item-103',
        orderId: 'ord-1002',
        productName: 'MajiSafi Citrus Degreasing Dishwashing Liquid',
        volumeMl: 5000,
        unitPriceTzs: 38000,
        quantity: 3,
        totalPriceTzs: 114000,
        productImage: 'https://images.unsplash.com/photo-1585421514284-efb74c2b69ba?q=80&w=800&auto=format&fit=crop',
      }
    ],
    subtotalTzs: 114000,
    deliveryFeeTzs: 6000,
    discountTzs: 5000,
    totalTzs: 115000,
    paymentMethod: 'tigopesa',
    paymentStatus: 'SUCCESS',
    paymentReference: 'SEL-TP9012384',
    orderStatus: 'shipped',
    createdAt: new Date(Date.now() - 86400000 * 1).toISOString(),
    updatedAt: new Date().toISOString(),
  }
];

let paymentsStore: PaymentTransaction[] = [
  {
    id: 'pay-1001',
    orderId: 'ord-1001',
    provider: 'mpesa',
    amountTzs: 88000,
    phoneNumber: '0754123456',
    transactionReference: 'SEL-MP8920149',
    status: 'SUCCESS',
    createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
  },
  {
    id: 'pay-1002',
    orderId: 'ord-1002',
    provider: 'tigopesa',
    amountTzs: 115000,
    phoneNumber: '0713987654',
    transactionReference: 'SEL-TP9012384',
    status: 'SUCCESS',
    createdAt: new Date(Date.now() - 86400000 * 1).toISOString(),
  }
];

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Log requests in dev
  app.use((req, res, next) => {
    if (req.path.startsWith('/api')) {
      console.log(`[API] ${req.method} ${req.path}`);
    }
    next();
  });

  // --- API ROUTES ---

  // GET /api/products
  app.get('/api/products', (req: Request, res: Response) => {
    const { category, search, minPrice, maxPrice, volume } = req.query;
    let list = [...productsStore];

    if (category && typeof category === 'string' && category !== 'all') {
      list = list.filter((p) => p.category === category);
    }

    if (search && typeof search === 'string') {
      const q = search.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.scent.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    if (volume && typeof volume === 'string' && volume !== 'all') {
      const volNum = parseInt(volume, 10);
      if (!isNaN(volNum)) {
        list = list.filter((p) => p.variants.some((v) => v.volumeMl === volNum));
      }
    }

    res.json(list);
  });

  // GET /api/products/:id
  app.get('/api/products/:id', (req: Request, res: Response) => {
    const p = productsStore.find((x) => x.id === req.params.id || x.slug === req.params.id);
    if (!p) {
      res.status(404).json({ error: 'Product not found' });
      return;
    }
    const productReviews = SAMPLE_REVIEWS.filter((r) => r.productId === p.id);
    res.json({ ...p, reviews: productReviews });
  });

  // POST /api/products (Admin)
  app.post('/api/products', (req: Request, res: Response) => {
    const { name, tagline, description, category, scent, ingredients, mainImage, galleryImages, variants } = req.body;

    if (!name || !category || !variants || !Array.isArray(variants) || variants.length === 0) {
      res.status(400).json({ error: 'Missing required product fields or variants' });
      return;
    }

    const newId = `prod-${Date.now()}`;
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-');

    const formattedVariants: ProductVariant[] = variants.map((v: any, idx: number) => ({
      id: `var-${newId}-${idx}`,
      productId: newId,
      volumeMl: Number(v.volumeMl) || 500,
      priceTzs: Number(v.priceTzs) || 10000,
      stockQuantity: Number(v.stockQuantity) || 50,
      sku: v.sku || `SKU-${Date.now()}-${idx}`,
      isBulkRefill: Number(v.volumeMl) >= 5000,
      bulkDiscountPercent: Number(v.bulkDiscountPercent) || (Number(v.volumeMl) >= 5000 ? 30 : 0),
    }));

    const newProduct: Product = {
      id: newId,
      name,
      slug,
      tagline: tagline || '',
      description: description || '',
      category,
      scent: scent || 'Unscented / Natural',
      ingredients: Array.isArray(ingredients) ? ingredients : (ingredients || '').split(',').map((s: string) => s.trim()),
      mainImage: mainImage || 'https://images.unsplash.com/photo-1607006344380-b6775a0824a7?q=80&w=800&auto=format&fit=crop',
      galleryImages: Array.isArray(galleryImages) ? galleryImages : [],
      isActive: true,
      rating: 5.0,
      reviewCount: 1,
      variants: formattedVariants,
      createdAt: new Date().toISOString(),
    };

    productsStore.unshift(newProduct);
    res.status(201).json(newProduct);
  });

  // PUT /api/products/:id (Admin)
  app.put('/api/products/:id', (req: Request, res: Response) => {
    const idx = productsStore.findIndex((p) => p.id === req.params.id);
    if (idx === -1) {
      res.status(404).json({ error: 'Product not found' });
      return;
    }

    const current = productsStore[idx];
    const updated = {
      ...current,
      ...req.body,
      variants: req.body.variants || current.variants,
    };

    productsStore[idx] = updated;
    res.json(updated);
  });

  // DELETE /api/products/:id (Admin)
  app.delete('/api/products/:id', (req: Request, res: Response) => {
    productsStore = productsStore.filter((p) => p.id !== req.params.id);
    res.json({ success: true, id: req.params.id });
  });

  // GET /api/delivery-regions
  app.get('/api/delivery-regions', (req: Request, res: Response) => {
    res.json(TANZANIA_REGIONS);
  });

  // POST /api/orders (Create Order)
  app.post('/api/orders', (req: Request, res: Response) => {
    const { customer, items, paymentMethod, deliveryFeeTzs, discountTzs, notes } = req.body;

    if (!customer || !customer.fullName || !customer.phoneNumber || !customer.deliveryAddress || !items || items.length === 0) {
      res.status(400).json({ error: 'Incomplete customer details or empty cart items' });
      return;
    }

    // Validate Tanzania Phone format (07XXXXXXXX or 06XXXXXXXX or +255XXXXXXXXX)
    const cleanPhone = customer.phoneNumber.replace(/\s+/g, '');
    const isTzPhone = /^(06|07|\+2556|\+2557|2556|2557)\d{8}$/.test(cleanPhone);
    if (!isTzPhone) {
      res.status(400).json({ error: 'Please enter a valid Tanzania mobile number starting with 06 or 07 (e.g. 0754123456).' });
      return;
    }

    let subtotal = 0;
    const orderItemsList = items.map((item: any, idx: number) => {
      const lineTotal = item.variant.priceTzs * item.quantity;
      subtotal += lineTotal;

      // Update variant stock in store
      for (const prod of productsStore) {
        const variant = prod.variants.find((v) => v.id === item.variant.id);
        if (variant) {
          variant.stockQuantity = Math.max(0, variant.stockQuantity - item.quantity);
        }
      }

      return {
        id: `item-${Date.now()}-${idx}`,
        orderId: '',
        productName: item.product.name,
        volumeMl: item.variant.volumeMl,
        unitPriceTzs: item.variant.priceTzs,
        quantity: item.quantity,
        totalPriceTzs: lineTotal,
        productImage: item.variant.image || item.product.mainImage,
      };
    });

    const deliveryFee = Number(deliveryFeeTzs) || 4000;
    const discount = Number(discountTzs) || 0;
    const grandTotal = Math.max(0, subtotal + deliveryFee - discount);

    const orderId = `ord-${Date.now()}`;
    const orderNumber = `AFR-2026-${Math.floor(1000 + Math.random() * 9000)}`;

    const newOrder: Order = {
      id: orderId,
      orderNumber,
      customer: {
        ...customer,
        phoneNumber: cleanPhone,
      },
      items: orderItemsList.map((i: any) => ({ ...i, orderId })),
      subtotalTzs: subtotal,
      deliveryFeeTzs: deliveryFee,
      discountTzs: discount,
      totalTzs: grandTotal,
      paymentMethod: paymentMethod || 'mpesa',
      paymentStatus: 'PENDING',
      orderStatus: 'pending',
      notes: notes || '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    ordersStore.unshift(newOrder);
    res.status(201).json(newOrder);
  });

  // GET /api/orders (Admin View All)
  app.get('/api/orders', (req: Request, res: Response) => {
    const { status } = req.query;
    let list = [...ordersStore];

    if (status && typeof status === 'string' && status !== 'all') {
      list = list.filter((o) => o.orderStatus === status || o.paymentStatus === status.toUpperCase());
    }

    res.json(list);
  });

  // GET /api/orders/track (Lookup by phone number or order number)
  app.get('/api/orders/track', (req: Request, res: Response) => {
    const { phone, orderNumber } = req.query;

    if (!phone && !orderNumber) {
      res.status(400).json({ error: 'Provide phone number or order number to track' });
      return;
    }

    let matches = [...ordersStore];

    if (phone && typeof phone === 'string') {
      const targetPhone = phone.replace(/\s+/g, '').replace('^\\+255', '0');
      matches = matches.filter((o) => o.customer.phoneNumber.includes(targetPhone.slice(-8)));
    }

    if (orderNumber && typeof orderNumber === 'string') {
      matches = matches.filter((o) => o.orderNumber.toLowerCase() === orderNumber.toLowerCase().trim());
    }

    res.json(matches);
  });

  // GET /api/orders/:id
  app.get('/api/orders/:id', (req: Request, res: Response) => {
    const order = ordersStore.find((o) => o.id === req.params.id || o.orderNumber === req.params.id);
    if (!order) {
      res.status(404).json({ error: 'Order not found' });
      return;
    }
    res.json(order);
  });

  // PUT /api/orders/:id/status (Admin status update)
  app.put('/api/orders/:id/status', (req: Request, res: Response) => {
    const order = ordersStore.find((o) => o.id === req.params.id);
    if (!order) {
      res.status(404).json({ error: 'Order not found' });
      return;
    }

    const { orderStatus, paymentStatus } = req.body;
    if (orderStatus) order.orderStatus = orderStatus;
    if (paymentStatus) order.paymentStatus = paymentStatus;
    order.updatedAt = new Date().toISOString();

    res.json(order);
  });

  // POST /api/payments/initiate (Selcom / Aggregator Mobile Money USSD Push)
  app.post('/api/payments/initiate', (req: Request, res: Response) => {
    const { orderId, provider, phoneNumber } = req.body;

    const order = ordersStore.find((o) => o.id === orderId);
    if (!order) {
      res.status(404).json({ error: 'Order not found for payment initialization' });
      return;
    }

    const providerCodeMap: Record<string, string> = {
      mpesa: 'SEL-MP',
      tigopesa: 'SEL-TP',
      airtelmoney: 'SEL-AM',
      halopesa: 'SEL-HP',
      selcom_card: 'SEL-CRD',
    };

    const prefix = providerCodeMap[provider] || 'SEL-PAY';
    const transactionReference = `${prefix}${Math.floor(10000000 + Math.random() * 90000000)}`;

    const newPayment: PaymentTransaction = {
      id: `pay-${Date.now()}`,
      orderId: order.id,
      provider: provider || 'mpesa',
      amountTzs: order.totalTzs,
      phoneNumber: phoneNumber || order.customer.phoneNumber,
      transactionReference,
      status: 'PENDING',
      createdAt: new Date().toISOString(),
    };

    paymentsStore.unshift(newPayment);

    // Return response simulating USSD Push trigger sent to phone
    res.json({
      success: true,
      transactionReference,
      status: 'PENDING',
      message: `USSD STK Push sent to ${phoneNumber || order.customer.phoneNumber}. Prompting m-money PIN entry...`,
      pollingIntervalMs: 3000,
    });
  });

  // POST /api/payments/verify (Simulates USSD PIN submission or webhook callback)
  app.post('/api/payments/verify', (req: Request, res: Response) => {
    const { transactionReference, approve, pinEntered } = req.body;

    const payment = paymentsStore.find((p) => p.transactionReference === transactionReference);
    if (!payment) {
      res.status(404).json({ error: 'Payment transaction reference not found' });
      return;
    }

    const order = ordersStore.find((o) => o.id === payment.orderId);

    if (approve === false) {
      payment.status = 'FAILED';
      if (order) {
        order.paymentStatus = 'FAILED';
      }
      res.json({
        success: false,
        status: 'FAILED',
        message: 'Payment cancelled or wrong USSD PIN entered. Please retry payment.',
      });
      return;
    }

    // Success simulation
    payment.status = 'SUCCESS';
    if (order) {
      order.paymentStatus = 'SUCCESS';
      order.paymentReference = transactionReference;
      order.orderStatus = 'paid';
      order.updatedAt = new Date().toISOString();
    }

    res.json({
      success: true,
      status: 'SUCCESS',
      transactionReference,
      orderNumber: order?.orderNumber,
      message: 'Payment confirmed! USSD push completed successfully.',
    });
  });

  // GET /api/admin/analytics
  app.get('/api/admin/analytics', (req: Request, res: Response) => {
    const totalOrdersCount = ordersStore.length;
    const paidOrders = ordersStore.filter((o) => o.paymentStatus === 'SUCCESS' || o.orderStatus === 'paid' || o.orderStatus === 'shipped' || o.orderStatus === 'delivered');
    const totalRevenueTzs = paidOrders.reduce((acc, o) => acc + o.totalTzs, 0);

    const topProductsMap: Record<string, { category: string; unitsSold: number; revenueTzs: number }> = {};
    const regionMap: Record<string, { orderCount: number; revenueTzs: number }> = {};

    for (const ord of paidOrders) {
      // Region stats
      const reg = ord.customer.region.split('(')[0].trim();
      if (!regionMap[reg]) regionMap[reg] = { orderCount: 0, revenueTzs: 0 };
      regionMap[reg].orderCount += 1;
      regionMap[reg].revenueTzs += ord.totalTzs;

      // Product stats
      for (const item of ord.items) {
        if (!topProductsMap[item.productName]) {
          topProductsMap[item.productName] = { category: 'Liquid Soap', unitsSold: 0, revenueTzs: 0 };
        }
        topProductsMap[item.productName].unitsSold += item.quantity;
        topProductsMap[item.productName].revenueTzs += item.totalPriceTzs;
      }
    }

    const topProducts = Object.entries(topProductsMap)
      .map(([name, data]) => ({ name, ...data }))
      .sort((a, b) => b.revenueTzs - a.revenueTzs)
      .slice(0, 5);

    const salesByRegion = Object.entries(regionMap)
      .map(([region, data]) => ({ region, ...data }))
      .sort((a, b) => b.revenueTzs - a.revenueTzs);

    res.json({
      totalRevenueTzs,
      totalOrdersCount,
      paidOrdersCount: paidOrders.length,
      pendingOrdersCount: ordersStore.filter((o) => o.paymentStatus === 'PENDING').length,
      topProducts,
      salesByRegion,
    });
  });

  // Vite development vs Production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`AfriSafi Express Server running at http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
});
