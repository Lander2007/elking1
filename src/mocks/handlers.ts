import { http, HttpResponse } from 'msw';
import { mockProducts } from '../lib/mockData';
import { Product, Order, OrderStatus, DashboardStats } from '../types';

// In-memory data persistence during session
let productsList: Product[] = [...mockProducts];
let ordersList: Order[] = [
  {
    id: 'ORD-8273',
    items: [
      {
        product: mockProducts[0],
        quantity: 1,
        selectedColor: 'Carbon Fiber Black'
      },
      {
        product: mockProducts[1],
        quantity: 2,
        selectedColor: 'Clear'
      }
    ],
    total: 169.97,
    status: 'processing',
    shipping: {
      fullName: 'John Doe',
      email: 'john@example.com',
      phone: '+1 555-0199',
      address: '123 Luxury Ave',
      city: 'New York',
      zipCode: '10001',
      country: 'United States'
    },
    payment: {
      method: 'credit_card',
      cardLastFour: '4242'
    },
    createdAt: new Date(Date.now() - 4 * 3600000).toISOString() // 4 hours ago
  },
  {
    id: 'ORD-9128',
    items: [
      {
        product: mockProducts[6],
        quantity: 1,
        selectedColor: 'Matte Black'
      }
    ],
    total: 74.74,
    status: 'pending',
    shipping: {
      fullName: 'Ahmad Al-Harbi',
      email: 'ahmad@example.com',
      phone: '+966 50 123 4567',
      address: '7482 King Fahd Rd',
      city: 'Riyadh',
      zipCode: '11564',
      country: 'Saudi Arabia'
    },
    payment: {
      method: 'cod'
    },
    createdAt: new Date(Date.now() - 24 * 3600000).toISOString() // 1 day ago
  }
];

export const handlers = [
  // GET all products
  http.get('/api/products', ({ request }) => {
    const url = new URL(request.url);
    const brand = url.searchParams.get('brand');
    const model = url.searchParams.get('model');
    const category = url.searchParams.get('category');
    const featured = url.searchParams.get('featured');

    let filtered = [...productsList];

    if (brand) {
      filtered = filtered.filter(p => p.brand === brand);
    }
    if (model) {
      filtered = filtered.filter(p => p.model === model);
    }
    if (category) {
      filtered = filtered.filter(p => p.category.toLowerCase() === category.toLowerCase());
    }
    if (featured === 'true') {
      filtered = filtered.filter(p => p.isFeatured);
    }

    return HttpResponse.json(filtered);
  }),

  // GET single product
  http.get('/api/products/:id', ({ params }) => {
    const { id } = params;
    const product = productsList.find(p => p.id === id);

    if (!product) {
      return new HttpResponse(null, { status: 404, statusText: 'Product not found' });
    }

    return HttpResponse.json(product);
  }),

  // GET search autocomplete or full search results
  http.get('/api/search', ({ request }) => {
    const url = new URL(request.url);
    const query = url.searchParams.get('q')?.toLowerCase() || '';

    if (!query) {
      return HttpResponse.json([]);
    }

    const filtered = productsList.filter(
      p =>
        p.name.toLowerCase().includes(query) ||
        p.nameAr.includes(query) ||
        p.model.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query) ||
        p.tags.some(tag => tag.toLowerCase().includes(query))
    );

    return HttpResponse.json(filtered);
  }),

  // POST checkout
  http.post('/api/checkout', async ({ request }) => {
    const body = (await request.json()) as {
      items: any[];
      shipping: any;
      payment: any;
      total: number;
    };

    const newOrder: Order = {
      id: 'ORD-' + Math.floor(1000 + Math.random() * 9000),
      items: body.items,
      total: body.total,
      status: 'pending',
      shipping: body.shipping,
      payment: body.payment,
      createdAt: new Date().toISOString()
    };

    // Deduct stock
    body.items.forEach(cartItem => {
      const prod = productsList.find(p => p.id === cartItem.product.id);
      if (prod) {
        prod.stock = Math.max(0, prod.stock - cartItem.quantity);
      }
    });

    ordersList = [newOrder, ...ordersList];
    return HttpResponse.json(newOrder, { status: 201 });
  }),

  // GET admin statistics
  http.get('/api/admin/stats', () => {
    const totalRevenue = ordersList
      .filter(o => o.status !== 'cancelled')
      .reduce((sum, o) => sum + o.total, 0);

    const totalOrders = ordersList.length;
    const totalProducts = productsList.length;
    const lowStockCount = productsList.filter(p => p.stock <= 5).length;

    // Generate last 7 days revenue chart mock
    const revenueByDate = Array.from({ length: 7 }).map((_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateString = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      // Calculate revenue on this date
      const dayRevenue = ordersList
        .filter(o => o.status !== 'cancelled' && new Date(o.createdAt).toDateString() === d.toDateString())
        .reduce((sum, o) => sum + o.total, 0);
      return {
        date: dateString,
        amount: parseFloat(dayRevenue.toFixed(2)) || (i === 6 ? 120 : i === 5 ? 240 : i === 4 ? 180 : 0) // fallback mock bump
      };
    }).reverse();

    // Group orders by status
    const statuses: OrderStatus[] = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];
    const ordersByStatus = statuses.map(status => ({
      status,
      count: ordersList.filter(o => o.status === status).length
    }));

    // Top products by sales counts
    const productSalesMap: Record<string, number> = {};
    ordersList.forEach(o => {
      if (o.status !== 'cancelled') {
        o.items.forEach(item => {
          productSalesMap[item.product.name] = (productSalesMap[item.product.name] || 0) + item.quantity;
        });
      }
    });

    const topProducts = Object.entries(productSalesMap)
      .map(([name, sales]) => ({ name, sales }))
      .sort((a, b) => b.sales - a.sales)
      .slice(0, 5);

    const stats: DashboardStats = {
      totalRevenue: parseFloat(totalRevenue.toFixed(2)),
      totalOrders,
      totalProducts,
      lowStockCount,
      revenueByDate,
      ordersByStatus,
      topProducts: topProducts.length ? topProducts : [{ name: productsList[0].name, sales: 5 }]
    };

    return HttpResponse.json(stats);
  }),

  // GET admin orders
  http.get('/api/admin/orders', () => {
    return HttpResponse.json(ordersList);
  }),

  // PATCH admin order status
  http.patch('/api/admin/orders/:id', async ({ params, request }) => {
    const { id } = params;
    const body = (await request.json()) as { status: OrderStatus };
    const orderIndex = ordersList.findIndex(o => o.id === id);

    if (orderIndex === -1) {
      return new HttpResponse(null, { status: 404, statusText: 'Order not found' });
    }

    ordersList[orderIndex].status = body.status;
    return HttpResponse.json(ordersList[orderIndex]);
  }),

  // POST admin create product
  http.post('/api/admin/products', async ({ request }) => {
    const body = (await request.json()) as Omit<Product, 'id'>;
    const newProduct: Product = {
      ...body,
      id: 'prod-' + Math.floor(1000 + Math.random() * 9000)
    };
    productsList = [newProduct, ...productsList];
    return HttpResponse.json(newProduct, { status: 201 });
  }),

  // PUT admin edit product
  http.put('/api/admin/products/:id', async ({ params, request }) => {
    const { id } = params;
    const body = (await request.json()) as Product;
    const productIndex = productsList.findIndex(p => p.id === id);

    if (productIndex === -1) {
      return new HttpResponse(null, { status: 404, statusText: 'Product not found' });
    }

    productsList[productIndex] = body;
    return HttpResponse.json(body);
  }),

  // DELETE admin product
  http.delete('/api/admin/products/:id', ({ params }) => {
    const { id } = params;
    const exists = productsList.some(p => p.id === id);

    if (!exists) {
      return new HttpResponse(null, { status: 404, statusText: 'Product not found' });
    }

    productsList = productsList.filter(p => p.id !== id);
    return HttpResponse.json({ success: true });
  })
];
