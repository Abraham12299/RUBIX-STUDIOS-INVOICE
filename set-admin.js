const admin = require('firebase-admin');
const serviceAccount = require('./service-account-key.json');

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

//  CHANGE THIS to your Gmail address
const emailToMakeAdmin = 'abrahamsosu16@gmail.com';

admin.auth().getUserByEmail(abrahamsosu16@gmail.com)
  .then((user) => admin.auth().setCustomUserClaims(user.uid, { admin: true }))
  .then(() => {
    console.log(` Admin claim set for ${abrahamsosu16@gmail.com}`);
    console.log('Now sign out and sign back in on the site to activate it.');
  })
  .catch((err) => console.error(' Error:', err));
