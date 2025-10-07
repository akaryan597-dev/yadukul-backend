const jwt = require('jsonwebtoken');
module.exports = function(req,res,next){
  const auth = req.headers.authorization;
  if(!auth) return res.status(401).json({msg:'No token'});
  const token = auth.split(' ')[1];
  try{
    const data = jwt.verify(token, process.env.JWT_SECRET || 'secretkey');
    req.user = data; next();
  }catch(e){ return res.status(401).json({msg:'Invalid token'})}
}
