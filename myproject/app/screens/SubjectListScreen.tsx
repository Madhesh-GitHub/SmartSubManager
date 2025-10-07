import React, { useState } from 'react';
import { FlatList, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { SubjectCard } from '@/components/SubjectCard';
import { useData } from '@/contexts/DataContext';
import { useThemeColor } from '@/hooks/use-theme-color';

export default function SubjectListScreen() {
  const { semesterId } = useLocalSearchParams<{ semesterId: string }>();
  const { semesters, addSubject } = useData();
  const [showAddForm, setShowAddForm] = useState(false);
  const [newSubjectName, setNewSubjectName] = useState('');
  
  const textColor = useThemeColor({}, 'text');
  const placeholderColor = useThemeColor({ light: '#666', dark: '#888' }, 'text');

  const semester = semesters.find(s => s.id === semesterId);

  const handleAddSubject = () => {
    if (newSubjectName.trim() && semesterId) {
      addSubject(semesterId, newSubjectName.trim());
      setNewSubjectName('');
      setShowAddForm(false);
    }
  };

  const handleSubjectPress = (subjectId: string) => {
    router.push(`/screens/TaskListScreen?semesterId=${semesterId}&subjectId=${subjectId}`);
  };

  if (!semester) {
    return (
      <ThemedView style={styles.container}>
        <ThemedText>Semester not found</ThemedText>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.title}>
        {semester.name}
      </ThemedText>

      <FlatList
        data={semester.subjects}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <SubjectCard
            subject={item}
            onPress={() => handleSubjectPress(item.id)}
          />
        )}
        style={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <ThemedView style={styles.emptyContainer}>
            <ThemedText style={styles.emptyText}>
              No subjects yet. Add one below!
            </ThemedText>
          </ThemedView>
        }
      />

      {showAddForm ? (
        <ThemedView style={styles.addForm} darkColor="#2a2a2a" lightColor="#f5f5f5">
          <TextInput
            style={[styles.input, { color: textColor }]}
            placeholder="Enter subject name"
            placeholderTextColor={placeholderColor}
            value={newSubjectName}
            onChangeText={setNewSubjectName}
            autoFocus
          />
          <ThemedView style={styles.formButtons}>
            <TouchableOpacity onPress={handleAddSubject} style={styles.addButton}>
              <ThemedText style={styles.addButtonText}>Add</ThemedText>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                setShowAddForm(false);
                setNewSubjectName('');
              }}
              style={styles.cancelButton}
            >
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
    paddingBottom: 10,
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