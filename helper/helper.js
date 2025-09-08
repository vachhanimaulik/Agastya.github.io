const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const nodeMailer = require('nodemailer');
// var admin = require("firebase-admin");
var ip = require('ip');
const moment = require('moment')

// const userAccount = admin.initializeApp({
//     credential: admin.credential.cert(serviceAccount)
// }, "user");

const COMMON_ERROR = "Error, Please try again...!";

const QUERY = {
    find: "find",
    findOne: "findOne",
    create: "create",
    findById: "findById",
    findOneAndDelete: "findOneAndDelete",
    findOneAndUpdate: "findOneAndUpdate",
    upsert: 'upsert',
    countDocuments: "countDocuments",
}

const HTTPStatus = {
    OK_STATUS: 200,
    CREATED: 201,
    BAD_REQUEST: 400,
    UNAUTHORIZED: 401,
    NOT_FOUND: 404,
    MEDIA_ERROR_STATUS: 415,
    VALIDATION_FAILURE_STATUS: 417,
    DATABASE_ERROR_STATUS: 422,
    INTERNAL_SERVER_ERROR: 500,
}

const { find, findOne, create, findById, findOneAndDelete, findOneAndUpdate, upsert, countDocuments } = QUERY
const url = process.env.backend_url;

module.exports = {
    QUERY,
    HTTPStatus,
    COMMON_ERROR,
    commonQuery: async (model, query, data = {}, update = {}, select = '', populate = null, perPage = 0, page = 0) => {
        try {
            let res;
            switch (query) {
                case find:
                    res = await model.find(data).sort(update).limit(perPage).skip(perPage * (page - 1)).select(select).populate(populate).lean();
                    break;
                case findOne:
                    res = await model.findOne(data).select(select).populate(populate).lean().sort(update);
                    break;
                case create:
                    res = await model.create(data);
                    break;
                case findById:
                    res = await model.findById(data);
                    break;
                case findOneAndDelete:
                    res = await model.findOneAndDelete(data).select(select);
                    break;
                case findOneAndUpdate:
                    res = await model.findOneAndUpdate(data, update, { new: true }).select(select);
                    break;
                case upsert:
                    res = await model.findOneAndUpdate(data, update, { upsert: true, new: true });
                    break;
                case countDocuments:
                    res = await model.countDocuments(data);
                    break;
            }
            if (!res || !data) {
                return {
                    status: 2,
                    message: COMMON_ERROR
                }
            } else {
                return {
                    status: 1,
                    data: res
                }
            }
        }
        catch (error) {
            return {
                status: 0,
                data: error
            }
        }
    },
    pagination: (data) => {
        perPage = Number.parseInt(data.perPage)
        page = Number.parseInt(data.page)
        if (!perPage && !page) {
            return {
                perPage: 0,
                page: 0
            }
        } else {
            return { perPage, page }
        }
    },
    createBcryptPassword: async (password) => {
        try {
            let hash_password = await bcrypt.hash(password, 10);
            return hash_password;
        } catch (err) {
            return {
                status: 0,
                message: "Error, please try again"
            };
        }
    },
    checkBcryptPassword: async (password, savedPassword) => {
        try {
            let is_match = await bcrypt.compare(password, savedPassword);
            if (!is_match) {
                return { status: 2, message: 'password do not match.' };
            } else {
                return { status: 1, message: 'Welcome to Project.' };
            };
        } catch (err) {
            return {
                status: 0,
                message: "password do not match"
            };
        }
    },
    generateToken: async (data) => {
        try {
            // let token = jwt.sign(data, process.env.SECRET_PRIVATE_KEY, { expiresIn: '1d' })
            let token = jwt.sign(data, process.env.SECRET_PRIVATE_KEY)
            return { status: 1, token };
        } catch (err) {
            return {
                status: 0,
                message: "token does not generated"
            };
        }
    },
    generateTokenForAdmin: async (data) => {
        try {
            let token = jwt.sign(data, process.env.SECRET_PRIVATE_KEY, { expiresIn: '1d' })
            // let token = jwt.sign(data, process.env.SECRET_PRIVATE_KEY)
            return { status: 1, token };
        } catch (err) {
            return {
                status: 0,
                message: "token does not generated"
            };
        }
    },
    generateEmailToken: async (data) => {
        try {
            let token = jwt.sign(data, process.env.SECRET_PRIVATE_KEY, { expiresIn: '10m' })
            // let token = jwt.sign(data, process.env.SECRET_PRIVATE_KEY)

            return { status: 1, token };
        } catch (err) {
            return {
                status: 0,
                message: "token does not generated"
            };
        }
    },
    verifyToken: async (token) => {
        try {
            let verify = jwt.verify(token, process.env.SECRET_PRIVATE_KEY)
            return { status: 1, verify };
        } catch (err) {
            return {
                status: 0,
                message: "token does not verified"
            };
        }
    },
    sendMailer: async (email, text, title, cc = null, attachments = []) => {
        try {
            let transporter = nodeMailer.createTransport({
                // host: "smtp.gmail.com",
                // port: 587,
                host: "smtp.gmail.com",
                port: 465,
                secure: true,
                requireTLS: true,
                auth: {
                    user: process.env.E_MAIL,
                    pass: process.env.PASSWORD,
                },
            });

            let info = await transporter.sendMail({
                from: process.env.E_MAIL,
                to: email,
                cc: cc,
                subject: title || "AGASTYA AGRO",
                text: "Agastya Agro",
                html: text,
                attachments: attachments
            });
            return { status: 1, info };
        }
        catch (err) {
            console.log(err);
            return {
                status: 0,
                message: "mail not send"
            };
        }
    },
    verifyPermission: async (roles = []) => {
        try {
            let verify = jwt.verify(token, process.env.SECRET_PRIVATE_KEY)
            return { status: 1, verify };
        } catch (err) {
            return {
                status: 0,
                message: "token does not verified"
            };
        }
    },

}