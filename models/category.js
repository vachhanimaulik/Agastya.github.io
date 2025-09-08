const mongoose = require('mongoose');

var categorySchema = mongoose.Schema(
    {
        category_name: {
            type: String,
            required: true
        },
        images: {
            type: String
        },
        product: [{
            type: mongoose.Schema.Types.ObjectId,
            ref: "product"
        }],
    },
    {
        timestamps: {
            createdAt: "created_at",
            updatedAt: "updated_at",
        }
    }
)

const category = mongoose.model("category", categorySchema);
module.exports = category