import mongoose, { type Model, Schema } from "mongoose";

export type StudentCourse =
  | "Computer Science"
  | "Data Science"
  | "Business Administration"
  | "Graphic Design"
  | "Cybersecurity";

export interface IStudent {
  name: string;
  email: string;
  phone: string;
  password: string;
  course: StudentCourse;
  createdAt: Date;
  updatedAt: Date;
}

const studentSchema = new Schema<IStudent>(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true, maxlength: 254 },
    phone: { type: String, required: true, trim: true, maxlength: 20 },
    password: { type: String, required: true, select: false },
    course: {
      type: String,
      required: true,
      enum: ["Computer Science", "Data Science", "Business Administration", "Graphic Design", "Cybersecurity"],
    },
  },
  { timestamps: true },
);

const Student: Model<IStudent> =
  (mongoose.models.Student as Model<IStudent> | undefined) ??
  mongoose.model<IStudent>("Student", studentSchema);

export default Student;
