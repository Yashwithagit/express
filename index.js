import express from 'express'
import path from 'path'
import url from 'url'
import logger from './middleware/logger.js'
import postRouter from './routes/blog.js'
const PORT=process.env.PORT||5000
const app=express()
app.use(express.json())
app.use(express.urlencoded({extended:true}))
// const __filepath=url.fileURLToPath(import.meta.url)
// const __dirname=path.dirname(__filepath)


// app.use(logger)

app.get('/api/posts',logger,postRouter)
// app.get('/:id',(req,res)=>{
//     const {id}=req.params
//     if(!id){
//         return res.status(400).json({message:`id is required`})
//     }
//     const filteredBlog=blogs.find((item)=>item.id===Number(id))
//     if(!filteredBlog){
//         return res.status(400).json({message:`blog doesn't exists`})
//     }
 
// res.json(filteredBlog)
// })

// app.post('/',(req,res)=>{
//     try {
//          const {title,para}=req.body
//        if(!title){
//         return res.status(400).json({message:`title is required`})
//     }
//     const newPostObj={
//         id:blogs.length+1,
//         title:title,
//         para:para?para:''
//     }
//     blogs.push(newPostObj)
//  res.json(blogs)

//     } catch (error) {
//       res.status(500).json({message:"NOt Found"})  
//     }
   
// })
// app.put('/:id',(req,res)=>{
//     try {
//         const {id}=req.params
//          const {title,para}=req.body
      
//     if(!id){
//         return res.status(400).json({message:`id is required to update`})
//     }
//     const filteredBlog=blogs.find((item)=>item.id===Number(id))
//     if(!filteredBlog){
//         return res.status(400).json({message:`blog doesn't exists`})
//     }
    
//     if(title)filteredBlog.title=title
//     if(para)filteredBlog.para=para
 
// res.json(blogs)

//     } catch (error) {
//       res.status(500).json({message:"NOt Found"})  
//     }
   
// })

// app.delete('/:id',(req,res)=>{
//     try {
//         const {id}=req.params
         
      
//     if(!id){
//         return res.status(400).json({message:`id is required to update`})
//     }
//     const filteredBlogLists=blogs.filter((item)=>item.id!==Number(id))
    
    
    
 
// res.json(filteredBlogLists)

//     } catch (error) {
//       res.status(500).json({message:"NOt Found"})  
//     }
   
// })



app.listen(PORT,()=>{console.log('server listening to',PORT)})