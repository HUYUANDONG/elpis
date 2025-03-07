module.exports = {
  '/api/proj/product/list': {
    get: {
      query: {
        type: 'object',
        properties: {
          page: { type: 'string' },
          size: { type: 'string' },
        },
        required: ['page', 'size'],
      },
    },
  },
  '/api/proj/product': {
    post: {
      body: {
        type: 'object',
        properties: {
          name: { type: 'string' },
          price: { type: 'number' },
          stock: { type: 'number' },
        },
        required: ['name'],
      },
    },
    put: {
      body: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          name: { type: 'string' },
          price: { type: 'number' },
          stock: { type: 'number' },
        },
        required: ['id', 'name'],
      },
    },
    delete: {
      body: {
        type: 'object',
        properties: {
          id: { type: 'string' },
        },
        required: ['id'],
      },
    },
    get: {
      query: {
        type: 'object',
        properties: {
          id: { type: 'string' },
        },
        required: ['id'],
      },
    },
  },
  '/api/proj/product_enum/list': {
    get: {},
  },
};
