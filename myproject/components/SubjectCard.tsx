import React from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import { ThemedView } from './themed-view';
import { ThemedText } from './themed-text';
import { Subject } from '@/types';

interface SubjectCardProps {
  subject: Subject;
  onPress: () => void;
}

export function SubjectCard({ subject, onPress }: SubjectCardProps) {
  const completedTasks = subject.tasks.filter(task => task.completed).length;
  const totalTasks = subject.tasks.length;

  return (
    <TouchableOpacity onPress={onPress} style={styles.container}>
      <ThemedView style={styles.card} darkColor="#2a2a2a">
        <ThemedText type="defaultSemiBold" style={styles.title}>
          {subject.name}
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
    fontSize: 16,
    marginBottom: 4,
  },
  progress: {
    fontSize: 12,
    opacity: 0.6,
  },
});