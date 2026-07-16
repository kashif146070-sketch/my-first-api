const initialItems = [{ id: 1, name: 'Sample item', completed: false }];

let items = initialItems.map((item) => ({ ...item }));

function cloneItem(item) {
  return { ...item };
}

function getItems() {
  return items.map(cloneItem);
}

function getItemById(id) {
  const item = items.find((entry) => entry.id === id);
  return item ? cloneItem(item) : null;
}

function createItem(payload) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    const error = new Error('Request body must be a JSON object');
    error.status = 400;
    throw error;
  }

  const name = typeof payload.name === 'string' ? payload.name.trim() : '';

  if (!name) {
    const error = new Error('Item name is required');
    error.status = 400;
    throw error;
  }

  const completed = typeof payload.completed === 'boolean' ? payload.completed : false;
  const item = {
    id: items.length ? items[items.length - 1].id + 1 : 1,
    name,
    completed
  };

  items.push(item);
  return cloneItem(item);
}

function updateItem(id, payload) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    const error = new Error('Request body must be a JSON object');
    error.status = 400;
    throw error;
  }

  const item = items.find((entry) => entry.id === id);

  if (!item) {
    return null;
  }

  if (Object.prototype.hasOwnProperty.call(payload, 'name')) {
    const name = typeof payload.name === 'string' ? payload.name.trim() : '';

    if (!name) {
      const error = new Error('Item name cannot be empty');
      error.status = 400;
      throw error;
    }

    item.name = name;
  }

  if (Object.prototype.hasOwnProperty.call(payload, 'completed')) {
    if (typeof payload.completed !== 'boolean') {
      const error = new Error('completed must be a boolean');
      error.status = 400;
      throw error;
    }

    item.completed = payload.completed;
  }

  return cloneItem(item);
}

function deleteItem(id) {
  const index = items.findIndex((entry) => entry.id === id);

  if (index === -1) {
    return false;
  }

  items.splice(index, 1);
  return true;
}

function resetItems() {
  items = initialItems.map((item) => ({ ...item }));
  return getItems();
}

module.exports = {
  createItem,
  deleteItem,
  getItemById,
  getItems,
  resetItems,
  updateItem
};
