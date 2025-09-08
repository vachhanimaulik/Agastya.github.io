const Products = require('../models/product');
const Career = require('../models/career');
const User = require('../models/users');
const Category = require('../models/category');
const { QUERY, HTTPStatus, COMMON_ERROR, commonQuery, checkBcryptPassword, pagination, createBcryptPassword, generateOTP, generateToken, generateEmailToken, verifyToken, sendMailer, forgotPasswordSendMailer, pushNotification, userPushNotification, riderPushNotification, contactUS, generateAlphanumeric } = require('../helper/helper');
const fs = require('fs');
const path = require("path");
const { find, create, findOne, findOneAndUpdate, findOneAndDelete, countDocuments, upsert, aggregate, membershipSort } = QUERY
const { OK_STATUS, CREATED, BAD_REQUEST, UNAUTHORIZED, NOT_FOUND, MEDIA_ERROR_STATUS, VALIDATION_FAILURE_STATUS, DATABASE_ERROR_STATUS, INTERNAL_SERVER_ERROR } = HTTPStatus;

module.exports = {

    /* Product listing. */
    // addProduct: async (req, res) => {
    //     // console.log("=========req.body=========");

    //     try {
    //         const { product_name, title, description, categories } = req.body;
    //         console.log(req.body, "=========req.body=========");

    //         var image1, profile;
    //         const { images } = req.files;
    //         console.log(req.files, "req.files");

    //         if (req?.files?.images) {
    //             image1 = images && images[0]?.filename;
    //             profile = image1 && path.join('images/', image1)
    //         }

    //         const addProducts = await commonQuery(Products, create, { images: profile, product_name, title, description, categories });
    //         // const addProducts = await commonQuery(Products, create, { product_name, title, description });
    //         console.log(addProducts, "---addProducts------");

    //         if (addProducts.status == 1) {
    //             res.status(OK_STATUS).json({
    //                 status: 1,
    //                 message: "Your Product has been added.",
    //                 data: addProducts.data
    //             })
    //         } else {
    //             res.status(BAD_REQUEST).json({
    //                 status: 0,
    //                 message: "Not Found."
    //             })
    //         }

    //     } catch (error) {
    //         return res.status(BAD_REQUEST).json({
    //             status: 0,
    //             message: COMMON_ERROR
    //         })
    //     }
    // },

    addProduct: async (req, res) => {
        try {
            const { product_name, title, description, categories } = req.body;

            let imagePaths = [];

            if (req?.files?.images) {
                imagePaths = req.files.images.map(file => path.join('images/', file.filename));
            }

            const addProducts = await commonQuery(
                Products,
                create,
                {
                    images: imagePaths,
                    product_name,
                    title,
                    description,
                    categories
                }
            );

            if (addProducts.status == 1) {
                res.status(OK_STATUS).json({
                    status: 1,
                    message: "Your Product has been added.",
                    data: addProducts.data
                })
            } else {
                res.status(BAD_REQUEST).json({
                    status: 0,
                    message: "Not Found."
                })
            }

        } catch (error) {
            console.error(error);
            return res.status(BAD_REQUEST).json({
                status: 0,
                message: COMMON_ERROR
            })
        }
    },

    getProduct: async (req, res) => {
        try {
            const { id } = req.params;
            // console.log(req.params, "-----req.params------");

            const getProduct = await commonQuery(Products, findOne, { _id: id });
            // console.log(getProduct, "------getProduct-----");

            if (getProduct.status == 1) {
                res.status(OK_STATUS).json({
                    status: 1,
                    message: "Product get successfully.",
                    data: getProduct.data
                })
            } else {
                res.status(BAD_REQUEST).json({
                    status: 0,
                    message: "Not Found."
                })
            }
        } catch (error) {
            return res.status(BAD_REQUEST).json({
                status: 0,
                message: COMMON_ERROR
            })
        }

    },

    // getAllProducts: async (req, res) => {
    //     try {
    //         const { perPage, page } = pagination(req.query);
    //         console.log(req.body, "---------req.body-------------");

    //         const Query2 = {};

    //         const populateData = {
    //             path: "categories",
    //             select: "category_name",
    //             match: Query2 && Query2,
    //         }
    //         console.log(populateData, "populateData");


    //         // const getAllProducts = await commonQuery(Products, find, {});
    //         const getAllProducts = await commonQuery(Products, find, {}, populateData);
    //         console.log(getAllProducts, "----------getAllProducts--------");

    //         let paginatedArray = getAllProducts?.data;
    //         console.log(paginatedArray, "--------paginatedArray--------");

    //         if (page && perPage) {
    //             const startIndex = (page - 1) * perPage;
    //             const endIndex = startIndex + perPage;
    //             paginatedArray = getAllProducts?.data?.slice(startIndex, endIndex);
    //         }

    //         if (getAllProducts.status == 1) {
    //             res.status(OK_STATUS).json({
    //                 status: 1,
    //                 message: 'Product list retrieved successfully.',
    //                 data: paginatedArray,
    //                 count: getAllProducts.data?.length,
    //                 page: page,
    //                 perPage: perPage,
    //                 pages: Math.ceil((getAllProducts.data?.length / perPage))
    //             })
    //         } else {
    //             res.status(BAD_REQUEST).json({
    //                 status: 0,
    //                 message: "Not Found."
    //             })
    //         }

    //     } catch (error) {
    //         return res.status(BAD_REQUEST).json({
    //             status: 0,
    //             message: COMMON_ERROR
    //         })
    //     }
    // },

    // getAllProducts: async (req, res) => {
    //     try {
    //         const { perPage, page } = pagination(req.query);
    //         console.log(req.body, "---------req.body-------------");

    //         const Query2 = {};

    //         const populateData = {
    //             path: "categories",
    //             select: "category_name",
    //             match: Query2
    //         }
    //         console.log(populateData, "populateData");


    //         // const getAllProducts = await commonQuery(Products, find, {});
    //         const getAllProducts = await Products.find({})
    //             .sort({ created_at: -1 })
    //             .populate({
    //                 path: "categories",
    //                 select: "category_name",
    //                 match: Query2
    //             });

    //         console.log(getAllProducts, "getAllProducts");

    //         let paginatedArray = getAllProducts;
    //         if (page && perPage) {
    //             const startIndex = (page - 1) * perPage;
    //             const endIndex = startIndex + perPage;
    //             paginatedArray = getAllProducts.slice(startIndex, endIndex);
    //         }

    //         if (getAllProducts.status !== 1) {
    //             res.status(OK_STATUS).json({
    //                 status: 1,
    //                 message: 'Product list retrieved successfully.',
    //                 data: paginatedArray,
    //                 count: getAllProducts.length,
    //                 page,
    //                 perPage,
    //                 pages: Math.ceil(getAllProducts.length / perPage)
    //             })
    //         } else {
    //             res.status(BAD_REQUEST).json({
    //                 status: 0,
    //                 message: "Not Found."
    //             })
    //         }

    //     } catch (error) {
    //         return res.status(BAD_REQUEST).json({
    //             status: 0,
    //             message: COMMON_ERROR
    //         })
    //     }
    // },

    getAllProducts: async (req, res) => {
        try {
            const { perPage, page, search, sorting } = req.query;

            let productQuery = {};
            let categoryQuery = {};

            if (search) {
                // Check categories first
                const categories = await Category.find({
                    category_name: { $regex: search, $options: "i" }
                }).select("_id");

                if (categories.length > 0) {
                    // If category found, filter products by those category IDs
                    productQuery = { categories: { $in: categories.map(c => c._id) } };
                } else {
                    // Otherwise, search by product name or title
                    productQuery = {
                        $or: [
                            { product_name: { $regex: search, $options: "i" } },
                            { title: { $regex: search, $options: "i" } }
                        ]
                    };
                }
            }

            // Fetch products
            const getAllProducts = await Products.find(productQuery)
                // .sort({ created_at: -1 })
                .sort({ created_at: sorting == "asc" ? 1 : -1 })
                .populate({
                    path: "categories",
                    select: "category_name images"
                });

            // Pagination
            let paginatedArray = getAllProducts;
            if (page && perPage) {
                const startIndex = (page - 1) * perPage;
                const endIndex = startIndex + parseInt(perPage);
                paginatedArray = getAllProducts.slice(startIndex, endIndex);
            }

            res.status(OK_STATUS).json({
                status: 1,
                message: 'Product list retrieved successfully.',
                data: paginatedArray,
                count: getAllProducts.length,
                page: Number(page) || 1,
                perPage: Number(perPage) || getAllProducts.length,
                pages: Math.ceil(getAllProducts.length / (perPage || getAllProducts.length))
            });

        } catch (error) {
            console.error(error);
            return res.status(BAD_REQUEST).json({
                status: 0,
                message: COMMON_ERROR
            });
        }
    },

    // category Page
    addCategory: async (req, res) => {
        try {
            const { category_name } = req.body;
            // console.log(req.body, "=========req.body=========");

            var image1, profile;
            const { images } = req.files;
            console.log(req.files, "req.files");

            if (req?.files?.images) {
                image1 = images && images[0]?.filename;
                profile = image1 && path.join('images/', image1)
            }

            const addCategory = await commonQuery(Category, create, { images: profile, category_name });
            // console.log(addCategory, "---addCategory------");

            if (addCategory.status == 1) {
                res.status(OK_STATUS).json({
                    status: 1,
                    message: "Your category has been added.",
                    data: addCategory.data
                })
            } else {
                res.status(BAD_REQUEST).json({
                    status: 0,
                    message: "Not Found."
                })
            }

        } catch (error) {
            return res.status(BAD_REQUEST).json({
                status: 0,
                message: COMMON_ERROR
            })
        }
    },

    getCategory: async (req, res) => {
        try {
            const { id } = req.params;
            // console.log(req.params, "-----req.params------");

            const getCategory = await commonQuery(Category, findOne, { _id: id });
            // console.log(getCategory, "------getCategory-----");

            if (getCategory.status == 1) {
                res.status(OK_STATUS).json({
                    status: 1,
                    message: "Category get successfully.",
                    data: getCategory.data
                })
            } else {
                res.status(BAD_REQUEST).json({
                    status: 0,
                    message: "Not Found."
                })
            }
        } catch (error) {
            return res.status(BAD_REQUEST).json({
                status: 0,
                message: COMMON_ERROR
            })
        }
    },

    // getAllCategory: async (req, res) => {
    //     try {
    //         const { perPage, page } = pagination(req.query);

    //         const getAllCategory = await commonQuery(Category, find, {}, { created_at: -1 });
    //         // console.log(getAllCategory, "-----getAllCategory------");

    //         let paginatedArray = getAllCategory?.data;
    //         // console.log(paginatedArray, "--------paginatedArray--------");

    //         if (page && perPage) {
    //             const startIndex = (page - 1) * perPage;
    //             const endIndex = startIndex + perPage;
    //             paginatedArray = getAllCategory?.data?.slice(startIndex, endIndex);
    //         }

    //         if (getAllCategory.status == 1) {
    //             res.status(OK_STATUS).json({
    //                 status: 1,
    //                 message: 'Category list retrieved successfully.',
    //                 data: paginatedArray,
    //                 count: getAllCategory.data?.length,
    //                 page: page,
    //                 perPage: perPage,
    //                 pages: Math.ceil((getAllCategory.data?.length / perPage))
    //             })
    //         } else {
    //             res.status(BAD_REQUEST).json({
    //                 status: 0,
    //                 message: "Not Found."
    //             })
    //         }

    //     } catch (error) {
    //         return res.status(BAD_REQUEST).json({
    //             status: 0,
    //             message: COMMON_ERROR
    //         })
    //     }
    // },

    getAllCategory: async (req, res) => {
        try {
            const { perPage, page } = pagination(req.query);

            const getAllCategory = await commonQuery(Category, find, {}, { created_at: -1 });
            // console.log(getAllCategory, "-----getAllCategory------");

            let paginatedArray = getAllCategory?.data;
            // console.log(paginatedArray, "--------paginatedArray--------");

            if (page && perPage) {
                const startIndex = (page - 1) * perPage;
                const endIndex = startIndex + perPage;
                paginatedArray = getAllCategory?.data?.slice(startIndex, endIndex);
            }

            if (getAllCategory.status == 1) {
                res.status(OK_STATUS).json({
                    status: 1,
                    message: 'Category list retrieved successfully.',
                    data: paginatedArray,
                    count: getAllCategory.data?.length,
                    page: page,
                    perPage: perPage,
                    pages: Math.ceil((getAllCategory.data?.length / perPage))
                })
            } else {
                res.status(BAD_REQUEST).json({
                    status: 0,
                    message: "Not Found."
                })
            }

        } catch (error) {
            return res.status(BAD_REQUEST).json({
                status: 0,
                message: COMMON_ERROR
            })
        }
    },

    // Career Page
    addCareer: async (req, res) => {
        try {
            const { product_name, location, time, description } = req.body;
            // console.log(req.body, "======req.body======");

            var image1, profile;
            const { images } = req.files;
            // console.log(req.files, "req.files");

            if (req?.files?.images) {
                image1 = images && images[0]?.filename;
                profile = image1 && path.join('images/', image1)
            }

            const addCareer = await commonQuery(Career, create, { images: profile, product_name, location, time, description });
            // console.log(addCareer, "-------career--------");

            if (addCareer.status == 1) {
                res.status(OK_STATUS).json({
                    status: 1,
                    message: "Your Product has been added.",
                    data: addCareer.data
                })
            }
            else {
                res.status(BAD_REQUEST).json({
                    status: 0,
                    message: "Not Found."
                })
            }

        } catch (error) {
            return res.status(BAD_REQUEST).json({
                status: 0,
                message: COMMON_ERROR
            })
        }
    },

    getCareer: async (req, res) => {
        try {
            const { id } = req.params;
            // console.log(req.params, "-----req.params------");

            const getCareer = await commonQuery(Career, findOne, { _id: id });
            // console.log(getCareer, "------getCareer-----");

            if (getCareer.status == 1) {
                res.status(OK_STATUS).json({
                    status: 1,
                    message: "Career get successfully.",
                    data: getCareer.data
                })
            } else {
                res.status(BAD_REQUEST).json({
                    status: 0,
                    message: "Not Found."
                })
            }
        } catch (error) {
            return res.status(BAD_REQUEST).json({
                status: 0,
                message: COMMON_ERROR
            })
        }
    },

    getAllCareer: async (req, res) => {
        try {
            const { perPage, page } = pagination(req.query);

            const getAllCareer = await commonQuery(Career, find, {}, { created_at: -1 });
            // console.log(getAllCareer, "-----getAllCareer------");

            let paginatedArray = getAllCareer?.data;
            // console.log(paginatedArray, "--------paginatedArray--------");

            if (page && perPage) {
                const startIndex = (page - 1) * perPage;
                const endIndex = startIndex + perPage;
                paginatedArray = getAllCareer?.data?.slice(startIndex, endIndex);
            }

            if (getAllCareer.status == 1) {
                res.status(OK_STATUS).json({
                    status: 1,
                    message: 'Career list retrieved successfully.',
                    data: paginatedArray,
                    count: getAllCareer.data?.length,
                    page: page,
                    perPage: perPage,
                    pages: Math.ceil((getAllCareer.data?.length / perPage))
                })
            } else {
                res.status(BAD_REQUEST).json({
                    status: 0,
                    message: "Not Found."
                })
            }

        } catch (error) {
            return res.status(BAD_REQUEST).json({
                status: 0,
                message: COMMON_ERROR
            })
        }
    },

    editCareer: async (req, res) => {
        try {

            const { id } = req.params;

            let profile, image1;
            if (req?.files?.images) {
                image1 = req?.files?.images[0]?.filename;
                profile = path.join('images/', image1);
            }

            const existImage = await commonQuery(Career, find, { _id: id });
            // console.log(existImage, "existIamge");

            if (existImage?.data?.images != null && image1) {
                if (fs.existsSync(path.join(__dirname + "/../public/" + existUser.data.main_image))) {
                    fs.unlinkSync(path.join(__dirname + "/../public/" + existUser.data.main_image))
                }
            }

            const input = {
                product_name: req.body.product_name,
                location: req.body.location,
                time: req.body.time,
                description: req.body.description,
                images: profile
            }
            // console.log(input, "input");

            const editCareer = await commonQuery(Career, findOneAndUpdate, { _id: id }, input);
            // console.log(editCareer, "------editCareer-------");


            if (editCareer.status == 1) {
                res.status(OK_STATUS).json({
                    status: 1,
                    message: 'Career updated successful!',
                    data: editCareer.data
                })
            } else {
                res.status(BAD_REQUEST).json({
                    status: 0,
                    message: 'Not Found.'
                })
            }



        } catch (error) {
            return rea.status(BAD_REQUEST).json({
                status: 0,
                message: COMMON_ERROR
            })
        }
    },

    deleteCareer: async (req, res) => {
        try {
            var { id } = req.params;

            const deleteCareer = await commonQuery(Career, findOneAndDelete, { _id: id });
            // console.log(deleteCareer, "deleteCareer");

            if (deleteCareer?.data?.images != null) {
                if (deleteCareer?.data?.main_image != null) {
                    if (fs.existsSync(path.join(__dirname, "../public/", deleteCareer.data.images))) {
                        fs.unlinkSync(path.join(__dirname, "../public/", deleteCareer.data.images));
                    }
                }

                res.status(OK_STATUS).json({
                    status: 1,
                    message: "Career deleted successfully.",
                    data: deleteCareer.data
                })
            } else {
                res.status(BAD_REQUEST).json({
                    status: 0,
                    message: "Not Found."
                })
            }




        } catch (error) {
            return res.status(BAD_REQUEST).json({
                status: 0,
                message: COMMON_ERROR
            })
        }
    },

    // applyNow: async (req, res) => {
    //     try {

    //         const { fullName, email, phone_no, address, description } = req.body;
    //         console.log(req.body, "----req.body----");

    //         let profile = null;
    //         if (req?.files?.resume) {
    //             const resumeFile = req.files.resume[0];
    //             profile = resumeFile && path.join('certificates/', resumeFile.filename);
    //         }

    //         // Save in DB
    //         const newUser = await User.create({
    //             fullName,
    //             email,
    //             phone_no,
    //             address,
    //             description,
    //             resume: profile
    //         });
    //         console.log(newUser, "------newUser----------");

    //         // Prepare email HTML
    //         const mailHtml = `
    //         <h2>New Job Application</h2>
    //         <p><b>Full Name:</b> ${fullName}</p>
    //         <p><b>Email:</b> ${email}</p>
    //         <p><b>Phone:</b> ${phone_no}</p>
    //         <p><b>Address:</b> ${address}</p>
    //         <p><b>Description:</b> ${description}</p>
    //         ${profile ? `<p><b>Resume:</b> Attached</p>` : "<p><b>Resume:</b> Not uploaded</p>"}
    //         `;

    //         console.log(mailHtml, "----------mailHtml--------");


    //         // Send mail to admin (your email)
    //         const mailOptions = {
    //             email: process.env.E_MAIL, // your receiving email
    //             title: "New Application Received",
    //             text: mailHtml,
    //         };

    //         console.log(mailOptions, "============mailOptions===========");


    //         // Attach resume if uploaded
    //         if (profile) {
    //             mailOptions.attachments = [
    //                 {
    //                     filename: path.basename(profile),
    //                     path: path.join(__dirname, `../public/${profile}`)
    //                 }
    //             ];
    //         }

    //         await sendMailer(mailOptions.email, mailOptions.text, mailOptions.title, null, mailOptions.attachments);

    //         return res.status(OK_STATUS).json({
    //             status: 1,
    //             message: "Application submitted successfully and email sent."
    //         });

    //     } catch (error) {
    //         return res.status(BAD_REQUEST).json({
    //             status: 0,
    //             message: "Not Found."
    //         })
    //     }
    // }

    applyNow: async (req, res) => {
        try {
            const { fullName, email, phone_no, address, description } = req.body;

            // const existEmail = await commonQuery(User, findOne, { email: email.toLowerCase() }, {})
            // console.log(existEmail, "existEmail");

            // if (existEmail.status !== 1) {

            let profile = null;
            if (req?.files?.resume) {
                const resumeFile = req.files.resume[0];
                profile = path.join('certificates/', resumeFile.filename);
            }

            // Save in DB
            const newUser = await User.create({
                fullName,
                email,
                phone_no,
                address,
                description,
                resume: profile
            });

            // ✅ only one mail trigger here
            const mailHtml = `
            <h2>New Job Application</h2>
            <p><b>Full Name:</b> ${fullName}</p>
            <p><b>Email:</b> ${email}</p>
            <p><b>Phone:</b> ${phone_no}</p>
            <p><b>Address:</b> ${address}</p>
            <p><b>Description:</b> ${description}</p>
            ${profile ? `<p><b>Resume:</b> Attached</p>` : "<p><b>Resume:</b> Not uploaded</p>"}
                `;

            let attachments = [];
            if (profile) {
                attachments.push({
                    filename: path.basename(profile),
                    path: path.join(__dirname, `../public/${profile}`)
                });
            }

            await sendMailer(process.env.E_MAIL, mailHtml, "New Application Received", null, attachments);

            return res.status(OK_STATUS).json({
                status: 1,
                message: "Application submitted successfully and email sent."
            });

            // } else {
            //     res.status(OK_STATUS).json({ status: 0, message: "This email is already exists." })
            // }

        } catch (error) {
            console.error("Error in applyNow:", error);
            return res.status(400).json({
                status: 0,
                message: "Something went wrong."
            });
        }
    },

    // Contact Us
    ContactUs: async (req, res) => {
        try {
            const { fullName, email, phone_no, firm_name, message } = req.body;
            console.log(req.body, "req.body");

            let profile = null;
            if (req?.files?.documents) {
                const documentsFile = req.files.documents[0];
                profile = path.join('certificates/', documentsFile.filename);
            }

            // Save in DB
            const newUser = await User.create({
                fullName,
                email,
                phone_no,
                firm_name,
                message,
                documents: profile
            });

            // ✅ only one mail trigger here
            const mailHtml = `
            <h2>Customer Question</h2>
            <p><b>Full Name:</b> ${fullName}</p>
            <p><b>Email:</b> ${email}</p>
            <p><b>Phone:</b> ${phone_no}</p>
            <p><b>firm_name:</b> ${firm_name}</p>
            <p><b>message:</b> ${message}</p>
            ${profile ? `<p><b>Documents:</b> Attached</p>` : "<p><b>Documents:</b> Not uploaded</p>"}
                `;

            let attachments = [];
            if (profile) {
                attachments.push({
                    filename: path.basename(profile),
                    path: path.join(__dirname, `../public/${profile}`)
                });
            }

            await sendMailer(process.env.E_MAIL, mailHtml, "New Application Received", null, attachments);

            return res.status(OK_STATUS).json({
                status: 1,
                message: "Application submitted successfully and email sent.",
                data: mailHtml.data
            });

        } catch (error) {
            console.error("Error in applyNow:", error);
            return res.status(BAD_REQUEST).json({
                status: 0,
                message: "Something went wrong."
            });
        }
    },

    // Send
    Send: async (req, res) => {
        try {
            const { fullName, email, phone_no, address, message, quantity } = req.body;
            console.log(req.body, "req.body");

            // Save in DB
            const newUser = await User.create({
                fullName,
                email,
                phone_no,
                address,
                message,
                quantity
            });
            console.log(newUser, "newUser");

            // ✅ mail body
            const mailHtml = `
            <h2>Customer Question</h2>
            <p><b>Full Name:</b> ${fullName}</p>
            <p><b>Email:</b> ${email}</p>
            <p><b>Phone:</b> ${phone_no}</p>
            <p><b>Address:</b> ${address}</p>
            <p><b>Message:</b> ${message}</p>
            <p><b>Quantity:</b> ${quantity}</p>
        `;

            // ✅ send mail (no attachments)
            await sendMailer(
                process.env.E_MAIL,
                mailHtml,
                "New Customer Question"
            );

            return res.status(OK_STATUS).json({
                status: 1,
                message: "Application submitted successfully and email sent."
            });

        } catch (error) {
            console.error("Error in Send API:", error);
            return res.status(BAD_REQUEST).json({
                status: 0,
                message: "Something went wrong."
            });
        }
    }

}
