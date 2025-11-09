const Firebase = require('firebase-admin')
const ServiceAccount = require('../drive-edfc9-firebase-adminsdk-fbsvc-72732dbc2d.json');

const firebase = Firebase.initializeApp({
  credential : Firebase.credential.cert(ServiceAccount),
  storageBucket: "drive-edfc9.firebasestorage.app"

})

module.exports = firebase ;