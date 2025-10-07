import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Semester, Subject, Task, AppData } from '@/types';

interface DataContextType {
  semesters: Semester[];
  addSemester: (name: string) => void;
  addSubject: (semesterId: string, name: string) => void;
  addTask: (semesterId: string, subjectId: string, title: string, dueDate: Date) => void;
  toggleTask: (semesterId: string, subjectId: string, taskId: string) => void;
  loading: boolean;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

const STORAGE_KEY = 'semester_task_manager_data';

export function DataProvider({ children }: { children: ReactNode }) {
  const [semesters, setSemesters] = useState<Semester[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    if (!loading) {
      saveData();
    }
  }, [semesters, loading]);

  const loadData = async () => {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEY);
      if (data) {
        const parsedData: AppData = JSON.parse(data);
        // Convert date strings back to Date objects
        const processedSemesters = parsedData.semesters.map(semester => ({
          ...semester,
          subjects: semester.subjects.map(subject => ({
            ...subject,
            tasks: subject.tasks.map(task => ({
              ...task,
              dueDate: new Date(task.dueDate)
            }))
          }))
        }));
        setSemesters(processedSemesters);
      }
    } catch (error) {
      console.error('Error loading data:', error);
    }
    setLoading(false);
  };

  const saveData = async () => {
    try {
      const data: AppData = { semesters };
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (error) {
      console.error('Error saving data:', error);
    }
  };

  const addSemester = (name: string) => {
    const newSemester: Semester = {
      id: Date.now().toString(),
      name,
      subjects: []
    };
    setSemesters(prev => [...prev, newSemester]);
  };

  const addSubject = (semesterId: string, name: string) => {
    setSemesters(prev => prev.map(semester => {
      if (semester.id === semesterId) {
        const newSubject: Subject = {
          id: Date.now().toString(),
          name,
          semesterId,
          tasks: []
        };
        return { ...semester, subjects: [...semester.subjects, newSubject] };
      }
      return semester;
    }));
  };

  const addTask = (semesterId: string, subjectId: string, title: string, dueDate: Date) => {
    setSemesters(prev => prev.map(semester => {
      if (semester.id === semesterId) {
        return {
          ...semester,
          subjects: semester.subjects.map(subject => {
            if (subject.id === subjectId) {
              const newTask: Task = {
                id: Date.now().toString(),
                title,
                dueDate,
                completed: false
              };
              return { ...subject, tasks: [...subject.tasks, newTask] };
            }
            return subject;
          })
        };
      }
      return semester;
    }));
  };

  const toggleTask = (semesterId: string, subjectId: string, taskId: string) => {
    setSemesters(prev => prev.map(semester => {
      if (semester.id === semesterId) {
        return {
          ...semester,
          subjects: semester.subjects.map(subject => {
            if (subject.id === subjectId) {
              return {
                ...subject,
                tasks: subject.tasks.map(task => {
                  if (task.id === taskId) {
                    return { ...task, completed: !task.completed };
                  }
                  return task;
                })
              };
            }
            return subject;
          })
        };
      }
      return semester;
    }));
  };

  return (
    <DataContext.Provider value={{
      semesters,
      addSemester,
      addSubject,
      addTask,
      toggleTask,
      loading
    }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}