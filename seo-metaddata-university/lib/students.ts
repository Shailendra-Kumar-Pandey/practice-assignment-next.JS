export type Student = {
  id: string;
  name: string;
  program: string;
  year: number;
  profile: string;
};

export const students: Student[] = [
  {
    id: "STU-1001",
    name: "Aarav Sharma",
    program: "Computer Science",
    year: 3,
    profile:
      "Aarav is a third-year Computer Science student interested in accessible software and human-centered technology.",
  },
  {
    id: "STU-1002",
    name: "Maya Lin",
    program: "Environmental Studies",
    year: 2,
    profile:
      "Maya is an Environmental Studies student exploring sustainable cities and community-led conservation.",
  },
  {
    id: "STU-1003",
    name: "Liam O'Connor",
    program: "Business Administration",
    year: 4,
    profile:
      "Liam is a final-year Business Administration student focused on responsible entrepreneurship.",
  },
];

export function getStudentById(id: string) {
  return students.find((student) => student.id === id);
}
