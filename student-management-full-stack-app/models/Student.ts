import mongoose, { Schema, Model } from "mongoose";

export interface IStudent {
  name: string;
  email: string;
  age: number;
}

const studentSchema = new Schema<IStudent>(
  {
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
    age: {
      type: Number,
      required: true,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

const Student: Model<IStudent> =
  (mongoose.models.Student as Model<IStudent>) ||
  mongoose.model<IStudent>("Student", studentSchema);

export default Student;