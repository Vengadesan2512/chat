import mongoose from "mongoose";

const contactSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  address: { type: String, required: true },
  image: {
    type: String,
    default: "",
  },
});

const contactModels =
  mongoose.model.contacts || mongoose.model("contacts", contactSchema);
export default contactModels;
