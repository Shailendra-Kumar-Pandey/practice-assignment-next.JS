const STUDENTS_API_URL = "https://dummyjson.com/users?limit=10";
const STUDENT_API_URL = "https://dummyjson.com/users";
const TEACHERS_API_URL = "https://jsonplaceholder.typicode.com/users";

export type Student = {
  id: number;
  name: string;
  email: string;
};

export type Teacher = {
  id: number;
  name: string;
  email: string;
};

type StudentApiUser = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isStudentApiUser(value: unknown): value is StudentApiUser {
  return (
    isRecord(value) &&
    typeof value.id === "number" &&
    typeof value.firstName === "string" &&
    typeof value.lastName === "string" &&
    typeof value.email === "string"
  );
}

function isTeacher(value: unknown): value is Teacher {
  return (
    isRecord(value) &&
    typeof value.id === "number" &&
    typeof value.name === "string" &&
    typeof value.email === "string"
  );
}

async function fetchJson(url: string, label: string): Promise<unknown> {
  const response = await fetch(url, { cache: "no-store" });

  if (!response.ok) {
    throw new Error(`${label} request failed (${response.status}).`);
  }

  return response.json();
}

export async function getStudents(): Promise<Student[]> {
  const data = await fetchJson(STUDENTS_API_URL, "Students");

  if (
    !isRecord(data) ||
    !Array.isArray(data.users) ||
    !data.users.every(isStudentApiUser)
  ) {
    throw new Error("The students API returned data in an unexpected format.");
  }

  return data.users.map((student) => ({
    id: student.id,
    name: `${student.firstName} ${student.lastName}`,
    email: student.email,
  }));
}

export async function getTeachers(): Promise<Teacher[]> {
  const data = await fetchJson(TEACHERS_API_URL, "Teachers");

  if (!Array.isArray(data) || !data.every(isTeacher)) {
    throw new Error("The teachers API returned data in an unexpected format.");
  }

  return data;
}

export async function getStudent(id: string): Promise<Student | null> {
  if (!/^\d+$/.test(id)) {
    return null;
  }

  const response = await fetch(`${STUDENT_API_URL}/${id}`, {
    cache: "no-store",
  });

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(`Student request failed (${response.status}).`);
  }

  const data: unknown = await response.json();

  if (!isStudentApiUser(data)) {
    throw new Error("The students API returned data in an unexpected format.");
  }

  return {
    id: data.id,
    name: `${data.firstName} ${data.lastName}`,
    email: data.email,
  };
}
