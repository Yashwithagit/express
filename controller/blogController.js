let blogs=[
    {
        id:1,
        title:'blog1',
        para:'This article is about the concept. For its use as a nickname, see Wikipedia.'
    },
    {
        id:2,
        title:'blog2',
        para:'This article is about the concept. For its use as a nickname, see Wikipedia.'
    },
    {
        id:3,
        title:'blog3',
        para:'This article is about the concept. For its use as a nickname, see Wikipedia.'
    },
]
export const getPosts=(req,res)=>{
  
     const {limit}=req.query
      if(!isNaN(limit) && limit>0){
        return res.json(blogs.slice(0,limit))
    }
     res.json(blogs)
 

}