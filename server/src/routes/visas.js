import { Router } from 'express';
import { records } from '../data/records.js';
import { normalizeSerial } from '../lib/serial.js';

const router = Router();

router.get('/:serial', (req, res) => {
  const serial = normalizeSerial(req.params.serial);
  if (!serial) return res.status(400).json({ error: 'invalid_serial' });

  const record = records[serial];
  if (!record) return res.status(404).json({ error: 'not_found' });

  res.json({ serial, ...record });
});

export default router;
