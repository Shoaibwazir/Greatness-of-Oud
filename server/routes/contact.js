import { Router } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { readJson, writeJson } from '../utils/readWriteJson.js';

const router = Router();

router.post('/', async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: 'Name, email, and message are required'
      });
    }

    const contacts = await readJson('contacts.json');

    const contact = {
      id: uuidv4(),
      name,
      email,
      phone: phone || '',
      subject: subject || 'General Inquiry',
      message,
      createdAt: new Date().toISOString()
    };

    contacts.unshift(contact);
    await writeJson('contacts.json', contacts);

    res.status(201).json({
      success: true,
      message: 'Thank you! We will respond within 24 hours.'
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to submit contact form' });
  }
});

export default router;
