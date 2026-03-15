const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({

    browserId: {
        type: String,
        required: true,
        unique: true
    },

    alias: {
        type: String,
        required: true
    },

    ip: {
        type: String
    },

    userAgent: {
        type: String
    }

}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);



/*
Example document -:

{
  "browserId": "8e7f92e2-33c0",
  "alias": "nova-4821",
  "ip": "102.33.22.11",
  "userAgent": "Mozilla/5.0 Chrome",
  "createdAt": "2026-03-12"
}

*/
