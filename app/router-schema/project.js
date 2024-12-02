module.exports = {
  '/api/project/list': {
    get: {
      query: {
        type: 'object',
        properties: {
          name: {
            type: 'string',
          },
        },
        required: ['name'],
      },
    },
  },
};
