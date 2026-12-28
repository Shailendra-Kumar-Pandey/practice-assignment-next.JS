import { Suspense } from "react";
import { connection } from "next/server";
import { connectDB } from "@/lib/db";
import Student from "@/models/Student";
import StudentManager from "@/components/student-manager";

export default function Home() {
  return (
    <Suspense fallback={<StudentDirectoryFallback />}>
      <StudentDirectory />
    </Suspense>
  );
}

async function StudentDirectory() {
  await connection();
  await connectDB();

  const records = await Student.find().lean();
  const students = records.map((student) => ({
    _id: student._id.toString(),
    name: student.name,
    email: student.email,
    age: student.age,
  }));

  return <StudentManager initialStudents={students} />;
}

function StudentDirectoryFallback() {
  return (
    <main className="server-loading">
      <span className="online-dot" />
      <span>Loading student directory...</span>
    </main>
  );
}
