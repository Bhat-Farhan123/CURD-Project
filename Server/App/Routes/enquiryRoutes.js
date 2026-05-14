const express = require("express");
const router = express.Router();

const EnquiryModel = require("../model/Enquiry.model");
const {
  enquiryInsert,
  enquiryGet,
  enquiryDelete,
  enquiryUpdateSingle,
  enquiryUpdate,
} = require("../controllers/enquriyController");

router.post("/insert", enquiryInsert);
router.get("/view", enquiryGet);
router.delete("/delete/:id", enquiryDelete);
router.get("/single/:id", enquiryUpdateSingle);
router.put("/update/:id", enquiryUpdate);

module.exports = router;
