const mongoose = require('mongoose');

var userSchema = mongoose.Schema(
    {
        fullName: {
            type: String,
            required: true
        },
        email: {
            type: String,
            required: true
        },
        phone_no: {
            type: String,
            required: true
        },
        address: {
            type: String
        },
        description: {
            type: String
        },
        resume: {
            type: String
        },
        documents: {
            type: String
        },
        quantity: {
            type: String
        },
        message: {
            type: String
        },
        firm_name: {
            type: String
        }
    },
    {
        timestamps: {
            createdAt: "created_at",
            updatedAt: "updated_at",
        }
    }
)

const user = mongoose.model("user", userSchema);
module.exports = user