import mongoose from "mongoose";

const connectDB = async () => {
  mongoose.connection.on("connected", () => {
    console.log("Database is connected");
  });
  try {
    await mongoose.connect(`${process.env.MONGODB_URL}`);
  } catch (error) {
    console.log("connection Databse Failed", error);
  }
};
export default connectDB;
