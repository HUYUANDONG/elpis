
module.exports = {
    '/api/proj/product/list':{
        get:{
            query:{
                type:'object',
                properties:{
                    page: { type: 'string' },
                    size: { type: 'string' },
                    
                },
                required:['page', 'size']
            }
        }
        
    },
    '/api/proj/product':{
        delete:{
            body:{
                type:'object',
                properties:{
                    id: { type:'string' },
                },
                required:['id']
            }
        }
    }
}