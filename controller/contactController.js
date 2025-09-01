import contactModels from "../dbModels/contactModels.js";
import { v2 as cloudinary } from "cloudinary";
///function for add the contacts
export const addContacts = async (req, res) => {
  try {
    // console.log("REQ.BODY:", req.body);
    // console.log("REQ.FILE:", req.file);
    const { name, email, phone, address } = req.body;
    const file = req.file;
    if (!name?.trim() || !email?.trim() || !phone?.trim() || !address?.trim()) {
      return res.json({ success: false, message: "Fill all the details" });
    }
    let imageUrl = "";
    if (file) {
      const result = await cloudinary.uploader.upload(file.path, {
        resource_type: "image",
      });
      imageUrl = result.secure_url;
    }
    const contactData = {
      name,
      email,
      phone,
      address,
      image: imageUrl,
    };
    const newContact = new contactModels(contactData);
    await newContact.save();
    res.status(201).json({
      success: true,
      message: "Contact added successfully",
      contact: newContact,
    });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

//function for update the contacts
export const updateContact = async (req, res) => {
  try {
    const { name, email, address, phone } = req.body; // remove image from here
    const ImageFile = req.file; // multer file if uploaded
    const id = req.params.id;

    // validate required fields
    if (!name || !address || !phone || !email) {
      return res.json({ success: false, message: "Fill all the fields" });
    }

    // prepare updated data
    const updatedData = { name, email, address, phone };

    // if user uploaded a new image
    if (ImageFile) {
      const imageUpload = await cloudinary.uploader.upload(ImageFile.path, {
        resource_type: "image",
      });
      updatedData.image = imageUpload.secure_url; // match schema field
    }

    const updatedContact = await contactModels.findByIdAndUpdate(
      id,
      updatedData,
      { new: true }
    );

    if (!updatedContact) {
      return res
        .status(404)
        .json({ success: false, message: "Contact not found" });
    }

    res.json({
      success: true,
      message: "Contact updated successfully",
      updatedContact,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: error.message });
  }
};
///function for delete the contacts
export const deleteContact = async (req, res) => {
  try {
    const id = req.params.id;
    const deletedContact = await contactModels.findByIdAndDelete(id);
    if (!deleteContact) {
      return res
        .status(404)
        .json({ success: false, message: "Contact not found" });
    }
    res.json({
      success: true,
      message: "Contact deleted successfully",
      deleteContact,
    });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// function for get all contacts
export const getContacts = async (req, res) => {
  try {
    const contacts = await contactModels.find();
    res.json({
      success: true,
      contact: contacts,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
};
