import { Router } from 'express';
import { readJson } from '../utils/readWriteJson.js';

const router = Router();

router.get('/', async (req, res) => {
  try {
    const products = await readJson('products.json');
    let filtered = [...products];

    const { family, brand, search, minPrice, maxPrice, sort, featured, limit } = req.query;

    if (family && family !== 'All') {
      filtered = filtered.filter(p => p.scentFamily === family);
    }

    if (brand && brand !== 'All') {
      filtered = filtered.filter(p => p.brand === brand);
    }

    if (search) {
      const q = search.toLowerCase();
      filtered = filtered.filter(
        p =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.scentFamily.toLowerCase().includes(q)
      );
    }

    if (minPrice) {
      filtered = filtered.filter(p => p.price >= Number(minPrice));
    }

    if (maxPrice) {
      filtered = filtered.filter(p => p.price <= Number(maxPrice));
    }

    if (featured === 'bestseller') {
      filtered = filtered.filter(p => p.isBestseller);
    } else if (featured === 'new') {
      filtered = filtered.filter(p => p.isNew);
    }

    if (sort === 'price-low') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sort === 'price-high') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sort === 'rating') {
      filtered.sort((a, b) => b.rating - a.rating);
    } else if (sort === 'name-asc') {
      filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    if (limit) {
      filtered = filtered.slice(0, Number(limit));
    }

    res.json({ success: true, count: filtered.length, products: filtered });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch products' });
  }
});

router.get('/brands', async (req, res) => {
  try {
    const products = await readJson('products.json');
    const brands = [...new Set(products.map(p => p.brand))].sort();
    res.json({ success: true, brands });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch brands' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const products = await readJson('products.json');
    const product = products.find(p => p.id === parseInt(req.params.id));

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    res.json({ success: true, product });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch product' });
  }
});

export default router;
