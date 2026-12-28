const mongoose = require("mongoose");

const tokenBlackListSchema = new mongoose.Schema({
    token: {
        type: String,
        required: [ true, "Token is required to blacklist"],
        unique: [true, "Token is already blackisted"]
    }
}, {
    timestamps: true
})

/**
 * tokens are not created for ever so
 * we remove them from db after sometime
 */

tokenBlackListSchema.index({createdAt : 1}, {
    expireAfterSeconds: 60*60*24*3 // 3 days
})

const tokenBlackListModel = mongoose.model("tokenBlackList", tokenBlackListSchema)

module.exports = tokenBlackListModel