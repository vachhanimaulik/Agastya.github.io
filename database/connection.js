const mongoose = require('mongoose');

let mongoDB = process.env.MONGOOSE_URI;

mongoose.connect(mongoDB);

let db = mongoose.connection;

db.on('connected', function () {
    console.log('Mongoose default connected.');
});

db.on('error', function (err) {
    console.log('Mongoose defult connection error: ' + err);
});

db.on('disconnected', function (err) {
    console.log('Mongoose default connection disconnected');
})

process.on('SIGINT', function () {
    db.close(function () {
        console.log('Mongoose default connection disconnected through app termination');
        process.exit(0);
        
    })
})