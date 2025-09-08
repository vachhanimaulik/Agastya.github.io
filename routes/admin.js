var express = require('express');
var router = express.Router();
var { multerData } = require("../middleware/imageUpload");


var { addProduct, getProduct, getAllProducts, addCategory, getCategory, getAllCategory, addCareer, getCareer, getAllCareer, editCareer, deleteCareer, applyNow, ContactUs, Send } = require('../controllers/adminController');

/* Product listing. */
router.post('/product/add-product', multerData.fields([{ name: "images", maxCount: 10 }]), addProduct);
router.get('/get-product/:id', getProduct);
router.get('/get-all-products', getAllProducts);

// category Page
router.post('/category/add-category', multerData.fields([{ name: "images", maxCount: 1 }]), addCategory);
router.get('/get-category/:id', getCategory);
router.get('/get-all-category', getAllCategory);

// Career Page
router.post('/career/add-career', multerData.fields([{ name: "images", maxCount: 1 }]), addCareer);
router.get('/get-career/:id', getCareer);
router.get('/get-all-career', getAllCareer);
router.patch('/edit-career/:id', multerData.fields([{ name: "images", maxCount: 1 }]), editCareer)
router.delete('/delete-career/:id', deleteCareer);

// Apply Now
router.post('/apply-now', multerData.fields([{ name: 'resume', maxCount: 1 }]), applyNow);

// Contect Us
router.post('/contact-us', multerData.fields([{ name: 'documents', maxCount: 1 }]), ContactUs);

// Send
router.post('/send', Send);

module.exports = router;

