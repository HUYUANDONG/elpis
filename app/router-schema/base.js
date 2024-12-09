module.exports = {
  pageParams: {
    page: { type: 'integer' },
    pageSize: { type: 'integer' },
  },
  pageParamsRequired: ['page', 'pageSize'],
};
