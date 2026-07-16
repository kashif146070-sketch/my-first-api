const express = require('express');
const {
  createItem,
  deleteItem,
  getItemById,
  getItems,
  resetItems,
  updateItem
} = require('../data/itemsStore');

const router = express.Router();

const checkArray = [
  'health endpoint active',
  'items list available',
  'item creation possible',
  'item update possible',
  'item delete possible'
];

router.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

router.get('/check', (req, res) => {
  res.json(checkArray);
});

router.get('/items', (req, res) => {
  res.json(getItems());
});

router.post('/items', (req, res, next) => {
  try {
    const item = createItem(req.body);
    res.status(201).json(item);
  } catch (error) {
    next(error);
  }
});

router.get('/items/:id', (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'Invalid item id' });
  }

  const item = getItemById(id);

  if (!item) {
    return res.status(404).json({ error: 'Item not found' });
  }

  res.json(item);
});

router.put('/items/:id', (req, res, next) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ error: 'Invalid item id' });
    }

    const item = updateItem(id, req.body);

    if (!item) {
      return res.status(404).json({ error: 'Item not found' });
    }

    res.json(item);
  } catch (error) {
    next(error);
  }
});

router.delete('/items/:id', (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'Invalid item id' });
  }

  const removed = deleteItem(id);

  if (!removed) {
    return res.status(404).json({ error: 'Item not found' });
  }

  res.status(204).send();
});

router.post('/reset', (req, res) => {
  res.json(resetItems());
});

module.exports = router;
