module.exports = (app) => {
    const BaseService = require('./base')(app);
    return class ProductServire extends BaseService {
        async getList() {

        }

    }

}