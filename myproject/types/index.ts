export interface Task {
  id: string;
  title: string;
  dueDate: Date;
  completed: boolean;
}

export interface Subject {
  id: string;
  name: string;
  semesterId: string;
  tasks: Task[];
}

export interface Semester {
  id: string;
  name: string;
  subjects: Subject[];
}

export interface AppData {
  semesters: Semester[];
}