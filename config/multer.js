const multer = require('multer');
const FirebaseStorage = require('multer-firebase-storage');
const firebase = require('./firebase.config');
const ServiceAccount = require('../drive-edfc9-firebase-adminsdk-fbsvc-72732dbc2d.json');
const { credential } = require('firebase-admin');

const storage =  FirebaseStorage({
 credentials: {
    projectId: ServiceAccount.project_id,
    clientEmail: ServiceAccount.client_email,
    privateKey: ServiceAccount.private_key,
  },
  bucketName : "drive-edfc9.firebasestorage.app",

  unique: true,
})

const upload = multer({
  storage:storage
})


module.exports = upload ;