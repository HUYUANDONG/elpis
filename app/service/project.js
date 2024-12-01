module.exports = (app) => {
    return class ProjectService {
        /**
         * 获取项目列表
         */
        async getList() {
            return [
                {
                    id: 1,
                    name: '项目1'
                },
                {
                    id: 2,
                    name: '项目2'
                }
            ]
        }
    }
}