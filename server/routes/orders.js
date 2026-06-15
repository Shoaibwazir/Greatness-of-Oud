import { Router } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { readJson, writeJson } from '../utils/readWriteJson.js';

const router = Router();

router.post('/', async (req, res) => {
  try {
    const { items, customer, shipping, paymentMethod, totals } = req.body;

    if (!items?.length || !customer?.email || !customer?.firstName || !customer?.lastName) {
      return res.status(400).json({
        success: false,
        message: 'Missing required order information'
      });
    }

    const orders = await readJson('orders.json');

    const order = {
      id: uuidv4(),
      orderNumber: `GOO-${Date.now().toString().slice(-8)}`,
      items,
      customer,
      shipping: shipping || {},
      paymentMethod: paymentMethod || 'card',
      totals: totals || {},
      status: 'confirmed',
      createdAt: new Date().toISOString()
    };

    orders.unshift(order);
    await writeJson('orders.json', orders);

    res.status(201).json({
      success: true,
      message: 'Order placed successfully',
      order: {
        id: order.id,
        orderNumber: order.orderNumber,
        total: order.totals?.total,
        status: order.status
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to create order' });
  }
});

router.get('/:orderNumber', async (req, res) => {
  try {
    const orders = await readJson('orders.json');
    const order = orders.find(
      o => o.orderNumber === req.params.orderNumber || o.id === req.params.orderNumber
    );

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    res.json({ success: true, order });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch order' });
  }
});

export default router;
