import cors from "cors";
import express from "express";
import "dotenv/config";
import upload from "./middleware/multer.js";
import connectDB from "./configure/connectDB.js";
import connectCloudinary from "./configure/cloudinary.js";
import {
  addContacts,
  deleteContact,
  getContacts,
  updateContact,
} from "./controller/contactController.js";

const app = express();
const port = process.env.PORT;
//db connection
connectDB();
//cloudinary connection
connectCloudinary();
app.use(express.json());
app.use(cors());

//api-endpoints
app.post("/addcontact", upload.single("image"), addContacts);
app.put("/update/:id", upload.single("image"), updateContact);
app.delete("/delete/:id", deleteContact);
app.get("/getcontacts", getContacts);

//server
app.get("/", (req, res) => {
  res.send("API is Working  Successfull");
});
app.listen(port, () => console.log("Server got Started", port));
