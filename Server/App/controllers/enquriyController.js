let EnquiryModel = require("../model/Enquiry.model");

let enquiryInsert = async (req, res) => {
  try {
    console.log("Request body:", req.body); // 👈 Add this
    const enquiry = new EnquiryModel(req.body);
    const savedData = await enquiry.save();

    res.status(201).json({
      status: 1,
      message: "Enquiry saved successfully",
      data: savedData,
    });
  } catch (error) {
    console.log("Insert error:", error); // 👈 Add this

    // ✅ Add this duplicate email check
    if (error.code === 11000) {
      return res.status(400).json({
        status: 0,
        message: "Email already exists",
      });
    }

    res.status(500).json({
      status: 0,
      message: "Error saving enquiry",
      error: error.message,
    });
  }
};

let enquiryGet = async (req, res) => {
  try {
    const allData = await EnquiryModel.find().sort({ createdAt: -1 });

    res.json({
      status: 1,
      enquiryData: allData,
    });
  } catch (error) {
    res.status(500).json({
      status: 0,
      message: "Error fetching enquiries",
      error: error.message,
    });
  }
};

let enquiryDelete = async (req, res) => {
  try {
    let enquiryId = req.params.id;

    await EnquiryModel.deleteOne({ _id: enquiryId });

    res.send({
      status: 1,
      message: "Enquiry deleted successfully",
    });
  } catch (error) {
    res.status(500).send({
      status: 0,
      message: error.message,
    });
  }
};

let enquiryUpdateSingle = async (req, res) => {
  let enquiryId = req.params.id;
  let enquiry = await EnquiryModel.findOne({ _id: enquiryId });
  res.send({
    status: 1,
    enquiry,
  });
};

let enquiryUpdate = async (req, res) => {
  try {
    let enquiryId = req.params.id;

    let { name, email, phone, message } = req.body;

    let updateObj = {
      name,
      email,
      phone,
      message,
    };

    let updateResult = await EnquiryModel.updateOne(
      { _id: enquiryId },
      updateObj,
    );

    res.send({
      status: 1,
      message: "Enquiry updated successfully",
      updateResult,
    });
  } catch (error) {
    // Duplicate email error
    if (error.code === 11000) {
      return res.status(400).send({
        status: 0,
        message: "Email already exists",
      });
    }

    res.status(500).send({
      status: 0,
      message: error.message,
    });
  }
};

module.exports = {
  enquiryInsert,
  enquiryGet,
  enquiryDelete,
  enquiryUpdateSingle,
  enquiryUpdate,
};

/*let userInsert = (req, res) => {
  let obj = {
    name: req.body.name,
    email: req.body.email,
    phone: req.body.phone,
    message: req.body.message,
  };

  let enquiry = new EnquiryModel({
    name: obj.name,
    email: obj.email,
    phone: obj.phone,
    message: obj.message,
  });

  enquiry
    .save()
    .then(() => {
      res.send("data send");
    })
    .catch((err) => {
      res.send(err);
    });
}; */
