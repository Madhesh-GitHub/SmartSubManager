import React from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import { ThemedView } from './themed-view';
import { ThemedText } from './themed-text';
import { Semester } from '@/types';

interface SemesterCardProps {
  semester: Semester;
  onPress: () => void;
}

export function SemesterCard({ semester, onPress }: SemesterCardProps) {
  const totalTasks = semester.subjects.reduce((acc, subject) => acc + subject.tasks.length, 0);
  const completedTasks = semester.subjects.reduce(
    (acc, subject) => acc + subject.tasks.filter(task => task.completed).length, 
    0
  );

  return (
    <TouchableOpacity onPress={onPress} style={styles.container}>
      <ThemedView style={styles.card} darkColor="#2a2a2a">
        <ThemedText type="defaultSemiBold" style={styles.title}>
          {semester.name}
        </ThemedText>
        <ThemedText style={styles.subtitle}>
          {semester.subjects.length} subjects
        </ThemedText>
        <ThemedText style={styles.progress}>
          {completedTasks}/{totalTasks} tasks completed
        </ThemedText>
      </ThemedView>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginVertical: 8,
  },
  card: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#444',
  },
  title: {
    fontSize: 18,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    opacity: 0.7,
    marginBottom: 4,
  },
  progress: {
    fontSize: 12,
    opacity: 0.6,
  },
});