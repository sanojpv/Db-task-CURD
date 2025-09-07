import mongoose from "mongoose";

const connectDatabase = async () => {
  try {
    await mongoose.connect(process.env.CLOUD_MONGO_URI, {
      // These options are no longer required on modern Mongoose, but harmless
      useNewUrlParser: true,
      useUnifiedTopology: true,
      dbName: process.env.DB_NAME || "db_task",
    });
    console.log(" Database connected successfully");
  } catch (error) {
    console.error(" Database connection failed:", error.message);
    process.exit(1);
  }
};

export default connectDatabase;
