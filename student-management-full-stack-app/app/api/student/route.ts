import mongoose from "mongoose";
import { connectDB } from "@/lib/db"; 

const handler = async (req: Request) => {
  await connectDB();
  // Your API logic here
  await mongoose.
};