const mongoose = require("mongoose");

const enquirySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },

  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },

  phone: {
    type: String,
    required: true,
    trim: true,
  },

  message: {
    type: String,
    trim: true,
    default: "",
  },
});

const EnquiryModel = mongoose.model("enquiries", enquirySchema);

module.exports = EnquiryModel;
