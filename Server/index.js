let express = require("express");
let mongoose = require("mongoose");
const enquiryRoutes = require("./App/Routes/enquiryRoutes");
const cors = require("cors");

let app = express();
require("dotenv").config();

app.use(cors());
app.use(express.json());
app.use("/api", enquiryRoutes);

mongoose
  .connect(process.env.DBURL)
  .then(() => {
    console.log("MongoDB Connected Successfully");
    app.listen(process.env.PORT || 3000, () => {
      console.log("Server is running");
    });
  })
  .catch((error) => {
    console.log("MongoDB Connection Error:", error);
  });
