const baseSchema = require('./base');
module.exports = {
  '/api/project/list': {
    get: {
      query: {
        type: 'object',
        properties: {
          ...baseSchema.pageParams,
          name: {
            type: 'string',
          },
        },
        required: [...baseSchema.pageParamsRequired],
      },
    },
  },
};
