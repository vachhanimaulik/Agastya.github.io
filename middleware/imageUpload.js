const multer = require('multer');

const userStorage = multer.diskStorage({
    destination: (req, file, cb) => {
        console.log(file.fieldname, "============ file.fieldname ==============");

        // if (file.fieldname == "logo" || file.fieldname == "profile_image" || file.fieldname == "file") {
        //     cb(null, "./public/logo");
        // }
        // else if (file.fieldname == "images" || file.fieldname == "main_image" || file.fieldname == "sub_images" || file.fieldname == "edit_sub_image") {
        //     cb(null, "./public/images");
        // }
        // else if ((file.fieldname == "qualification")) {
        //     cb(null, './public/certificates');
        // }

        if (file.fieldname == "images") {
            cb(null, "./public/images");
        }
        else if ((file.fieldname == "resume" || file.fieldname == "documents")) {
            cb(null, './public/certificates');
        }

    },
    filename: function (req, file, cb) {
        cb(null, `${file.originalname.toLowerCase().split(" ").join("-")?.split(".")[0]}_${file.fieldname}_${Date.now()}.${file.mimetype.split("/")[1]}`);
    },
});

const multerData = multer({
    storage: userStorage,
    // limits: { fileSize: 5 * 1024 * 1024 },
    // fileFilter: filefilter,
});

module.exports = { multerData };

