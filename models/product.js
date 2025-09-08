const mongoose = require('mongoose');

var productSchema = mongoose.Schema(
    {
        product_name: {
            type: String,
            required: true
        },
        title: {
            type: String,
            required: true
        },
        description: {
            type: String,
            required: true
        },
        categories: [{
            type: mongoose.Schema.Types.ObjectId,
            ref: "category"
        }],
        // images: [{
        //     filePath: {
        //         type: String
        //     }
        // }],
        // images: {
        //     type: String
        // }
        images: [
            {
                type: String
            }
        ]
    },
    {
        timestamps: {
            createdAt: "created_at",
            updatedAt: "updated_at",
        }
    }
)

const product = mongoose.model("product", productSchema);
module.exports = product