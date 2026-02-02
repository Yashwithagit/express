const logger=(req,res,next)=>{
    console.log(req)
    console.log(`${req.url}--- ${req.method}`)
    next()
}
export default logger