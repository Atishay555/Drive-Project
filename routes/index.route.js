const express = require('express');
const router = express.Router();
const upload = require('../config/multer');
const fileModels = require('../models/file.models');
const authMiddleware = require('../middleware/authe.js');
const fireBase = require('../config/firebase.config');

router.get('/home',authMiddleware,async(req,res)=>{
  const userFiles = await fileModels.find({
    user: req.user.userId
  })
  console.log(userFiles);
  res.render('home',{
    files : userFiles
  });
})
router.post('/upload',authMiddleware,upload.single('file'),async(req,res)=>{
  const newfile = await fileModels.create({
    path : req.file.path,
    originalName : req.file.originalname,
    user : req.user.userId
  })
  res.json(newfile);
})
router.get('/download/:path',authMiddleware,async(req,res)=>{
  const loggedInUser = req.user.userId  ; 
  const path= req.params.path ;  
  const file= await fileModels.findOne({
    user:loggedInUser,
    path:path
  })
  if(!file){
    return res.status(404).json({
      message:"File not found"
    })
  }

  const SignedUrl = await fireBase.storage().bucket().file(file.path).getSignedUrl({
    action:'read',
    expires:Date.now() + 2 * 60 * 1000 //2 minutes
  })
  res.redirect(SignedUrl[0]);


})


module.exports = router ; 