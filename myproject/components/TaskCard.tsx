import React from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import { ThemedView } from './themed-view';
import { ThemedText } from './themed-text';
import { Task } from '@/types';

interface TaskCardProps {
  task: Task;
  onToggle: () => void;
}

export function TaskCard({ task, onToggle }: TaskCardProps) {
  const isOverdue = !task.completed && task.dueDate < new Date();
  const dueDateText = task.dueDate.toLocaleDateString();

  return (
    <TouchableOpacity onPress={onToggle} style={styles.container}>
      <ThemedView 
        style={[
          styles.card,
          task.completed && styles.completedCard,
          isOverdue && styles.overdueCard
        ]} 
        darkColor="#2a2a2a"
      >
        <ThemedText 
          type="defaultSemiBold" 
          style={[
            styles.title,
            task.completed && styles.completedText
          ]}
        >
          {task.title}
        </ThemedText>
        <ThemedText 
          style={[
            styles.dueDate,
            isOverdue && styles.overdueText,
            task.completed && styles.completedText
          ]}
        >
          Due: {dueDateText}
        </ThemedText>
        {task.completed && (
          <ThemedText style={styles.completedBadge}>✓ Completed</ThemedText>
        )}
        {isOverdue && !task.completed && (
          <ThemedText style={styles.overdueBadge}>! Overdue</ThemedText>
        )}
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
  completedCard: {
    borderColor: '#4CAF50',
    opacity: 0.7,
  },
  overdueCard: {
    borderColor: '#f44336',
  },
  title: {
    fontSize: 16,
    marginBottom: 4,
  },
  completedText: {
    textDecorationLine: 'line-through',
    opacity: 0.6,
  },
  dueDate: {
    fontSize: 12,
    opacity: 0.7,
  },
  overdueText: {
    color: '#f44336',
  },
  completedBadge: {
    fontSize: 12,
    color: '#4CAF50',
    marginTop: 4,
  },
  overdueBadge: {
    fontSize: 12,
    color: '#f44336',
    marginTop: 4,
  },
});