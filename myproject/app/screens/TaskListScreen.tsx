import React, { useState } from 'react';
import { FlatList, StyleSheet, TextInput, TouchableOpacity, Platform } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import DateTimePicker from '@react-native-community/datetimepicker';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { TaskCard } from '@/components/TaskCard';
import { useData } from '@/contexts/DataContext';
import { useThemeColor } from '@/hooks/use-theme-color';

export default function TaskListScreen() {
  const { semesterId, subjectId } = useLocalSearchParams<{ 
    semesterId: string; 
    subjectId: string; 
  }>();
  const { semesters, addTask, toggleTask } = useData();
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  
  // Set default due date to 7 days from now instead of today
  const getDefaultDueDate = () => {
    const date = new Date();
    date.setDate(date.getDate() + 7);
    return date;
  };
  
  const [dueDate, setDueDate] = useState(getDefaultDueDate());
  const [showDatePicker, setShowDatePicker] = useState(false);
  
  const textColor = useThemeColor({}, 'text');
  const placeholderColor = useThemeColor({ light: '#666', dark: '#888' }, 'text');

  const semester = semesters.find(s => s.id === semesterId);
  const subject = semester?.subjects.find(s => s.id === subjectId);

  const handleAddTask = () => {
    if (newTaskTitle.trim() && semesterId && subjectId) {
      addTask(semesterId, subjectId, newTaskTitle.trim(), dueDate);
      setNewTaskTitle('');
      setDueDate(getDefaultDueDate()); // Reset to default
      setShowAddForm(false);
    }
  };

  const handleDateChange = (event: any, selectedDate?: Date) => {
    setShowDatePicker(Platform.OS === 'ios');
    if (selectedDate) {
      setDueDate(selectedDate);
    }
  };

  const handleToggleTask = (taskId: string) => {
    if (semesterId && subjectId) {
      toggleTask(semesterId, subjectId, taskId);
    }
  };

  const resetForm = () => {
    setShowAddForm(false);
    setNewTaskTitle('');
    setDueDate(getDefaultDueDate());
  };

  if (!semester || !subject) {
    return (
      <ThemedView style={styles.container}>
        <ThemedText>Subject not found</ThemedText>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.title}>
        {subject.name}
      </ThemedText>
      <ThemedText style={styles.subtitle}>
        {semester.name}
      </ThemedText>

      <FlatList
        data={subject.tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TaskCard
            task={item}
            onToggle={() => handleToggleTask(item.id)}
          />
        )}
        style={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <ThemedView style={styles.emptyContainer}>
            <ThemedText style={styles.emptyText}>
              No tasks yet. Add one below!
            </ThemedText>
          </ThemedView>
        }
      />

      {showAddForm ? (
        <ThemedView style={styles.addForm} darkColor="#2a2a2a" lightColor="#f5f5f5">
          <TextInput
            style={[styles.input, { color: textColor }]}
            placeholder="Enter task title"
            placeholderTextColor={placeholderColor}
            value={newTaskTitle}
            onChangeText={setNewTaskTitle}
            autoFocus
          />
          
          <TouchableOpacity
            onPress={() => setShowDatePicker(true)}
            style={styles.dateButton}
          >
            <ThemedText style={styles.dateButtonText}>
              Due Date: {dueDate.toLocaleDateString()}
            </ThemedText>
            <ThemedText style={styles.dateHint}>
              (Tap to change)
            </ThemedText>
          </TouchableOpacity>

          {showDatePicker && (
            <DateTimePicker
              value={dueDate}
              mode="date"
              display="default"
              onChange={handleDateChange}
              minimumDate={new Date()} // Prevent selecting past dates
            />
          )}

          <ThemedView style={styles.formButtons}>
            <TouchableOpacity onPress={handleAddTask} style={styles.addButton}>
              <ThemedText style={styles.addButtonText}>Add Task</ThemedText>
            </TouchableOpacity>
            <TouchableOpacity onPress={resetForm} style={styles.cancelButton}>
              <ThemedText>Cancel</ThemedText>
            </TouchableOpacity>
          </ThemedView>
        </ThemedView>
      ) : (
        <TouchableOpacity
          onPress={() => setShowAddForm(true)}
          style={styles.fab}
        >
          <ThemedText style={styles.fabText}>+</ThemedText>
        </TouchableOpacity>
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  title: {
    padding: 20,
    paddingBottom: 5,
  },
  subtitle: {
    paddingHorizontal: 20,
    paddingBottom: 10,
    opacity: 0.7,
  },
  list: {
    flex: 1,
  },
  emptyContainer: {
    padding: 40,
    alignItems: 'center',
  },
  emptyText: {
    opacity: 0.6,
    textAlign: 'center',
  },
  addForm: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#444',
  },
  input: {
    borderWidth: 1,
    borderColor: '#444',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
  dateButton: {
    borderWidth: 1,
    borderColor: '#444',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
  dateButtonText: {
    color: '#0a7ea4',
    fontSize: 16,
  },
  dateHint: {
    fontSize: 12,
    opacity: 0.6,
    marginTop: 4,
  },
  formButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  addButton: {
    backgroundColor: '#0a7ea4',
    padding: 12,
    borderRadius: 8,
    flex: 1,
    alignItems: 'center',
  },
  addButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  cancelButton: {
    padding: 12,
    borderRadius: 8,
    flex: 1,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#444',
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#0a7ea4',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  fabText: {
    fontSize: 24,
    color: 'white',
    fontWeight: 'bold',
  },
});