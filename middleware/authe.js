const jwt = require('jsonwebtoken');


function auth(req,res,next){

  const token = req.cookies.token ; 

  if(!token){
    return res.sendStatus(401).json({
      message:"Unautorized Access"
    })
  }
  try{
    const decoded = jwt.verify(token,process.env.JWT_SECRET);

    req.user = decoded ;
    return next();
  }
  catch(err){
    return res.sendStatus(401).json({
      message:"Unautorized Access"
    })
  }
}

module.exports = auth ;