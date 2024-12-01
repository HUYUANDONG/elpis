module.exports = {
    //判断是否本地
    isLocal() {
        return process.env._ENV === 'local'
    },
    //判断是否测试
    isBeta() {
        return process.env._ENV === 'beta'
    },
    //判断是否生成
    isProduction() {
        return process.env._ENV === 'production'
    },
    //获取环境
    get() {
        return process.env._ENV ?? 'local'
    }
        
}