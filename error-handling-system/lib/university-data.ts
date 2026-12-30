export type Student = {
  id: string;
  name: string;
  email: string;
  program: string;
  year: number;
  status: "Active" | "On leave";
};

export type Teacher = {
  id: string;
  name: string;
  department: string;
  title: string;
  status: "Available" | "Teaching";
};

const students: Student[] = [
  {
    id: "STU-1001",
    name: "Aarav Sharma",
    email: "aarav.sharma@northstar.edu",
    program: "Computer Science",
    year: 3,
    status: "Active",
  },
  {
    id: "STU-1002",
    name: "Maya Lin",
    email: "maya.lin@northstar.edu",
    program: "Data Science",
    year: 2,
    status: "Active",
  },
  {
    id: "STU-1003",
    name: "Liam O'Connor",
    email: "liam.oconnor@northstar.edu",
    program: "Electrical Engineering",
    year: 4,
    status: "On leave",
  },
  {
    id: "STU-1004",
    name: "Sofia Martinez",
    email: "sofia.martinez@northstar.edu",
    program: "Business Administration",
    year: 3,
    status: "Active",
  },
];

const teachers: Teacher[] = [
  {
    id: "FAC-201",
    name: "Dr. Elena Vance",
    department: "Computer Science",
    title: "Professor",
    status: "Available",
  },
  {
    id: "FAC-202",
    name: "Prof. Marcus Sterling",
    department: "Data Science",
    title: "Associate Professor",
    status: "Teaching",
  },
  {
    id: "FAC-203",
    name: "Dr. Priya Nair",
    department: "Electrical Engineering",
    title: "Professor",
    status: "Available",
  },
];

export async function getStudents() {
  return students;
}

export async function getStudentById(id: string) {
  return students.find((student) => student.id === id);
}

export async function getTeachers() {
  return teachers;
}

export async function getStudentStatistics() {
  const allStudents = await getStudents();
  return {
    total: allStudents.length,
    active: allStudents.filter((student) => student.status === "Active").length,
    programs: new Set(allStudents.map((student) => student.program)).size,
  };
}

export async function getTeacherStatistics() {
  const allTeachers = await getTeachers();
  return {
    total: allTeachers.length,
    available: allTeachers.filter((teacher) => teacher.status === "Available").length,
    departments: new Set(allTeachers.map((teacher) => teacher.department)).size,
  };
}
