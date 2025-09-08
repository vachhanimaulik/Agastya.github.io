const mongoose = require('mongoose');

var careerSchema = mongoose.Schema(
    {
        product_name: {
            type: String,
            required: true
        },
        location: {
            type: String,
            required: true
        },
        time: {
            type: String
        },
        description: {
            type: String,
            required: true
        },
        images: {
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

const career = mongoose.model("career", careerSchema);
module.exports = career