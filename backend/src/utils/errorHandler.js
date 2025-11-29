export default function errorHandler(err,req,res,next){
    console.error(err);
    const status=err.status||500;
    res.status(status).json({
        error:true,
        message:err.message||"internal server error",
        details:process.env.NODE_ENV==="development"?err.stack:undefined
        

    })
}