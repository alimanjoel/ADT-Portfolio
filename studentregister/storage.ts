import AsyncStorage from '@react-native-async-storage/async-storage';

export const STUDENT_KEY = 'registered_student';

export type Student = {
  fullName: string;
  studentId: string;
  course: string;
  yearLevel: string;
  email: string;
  contactNumber: string;
  profileImage: string;
};

export async function saveStudent(student: Student) {
  const studentText = JSON.stringify(student);
  await AsyncStorage.setItem(STUDENT_KEY, studentText);
}

export async function getStudent(): Promise<Student | null> {
  const studentText = await AsyncStorage.getItem(STUDENT_KEY);

  if (studentText === null) {
    return null;
  }

  return JSON.parse(studentText);
}

export async function deleteStudent() {
  await AsyncStorage.removeItem(STUDENT_KEY);
}
