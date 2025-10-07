import React, { useState } from 'react';
import { FlatList, StyleSheet, TextInput, TouchableOpacity, Alert } from 'react-native';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { SemesterCard } from '@/components/SemesterCard';
import { useData } from '@/contexts/DataContext';
import { router } from 'expo-router';
import { useThemeColor } from '@/hooks/use-theme-color';

export default function SemesterListScreen() {
  const { semesters, addSemester } = useData();
  const [showAddForm, setShowAddForm] = useState(false);
  const [newSemesterName, setNewSemesterName] = useState('');
  
  const textColor = useThemeColor({}, 'text');
  const placeholderColor = useThemeColor({ light: '#666', dark: '#888' }, 'text');

  const handleAddSemester = () => {
    if (newSemesterName.trim()) {
      addSemester(newSemesterName.trim());
      setNewSemesterName('');
      setShowAddForm(false);
    }
  };

  const handleSemesterPress = (semesterId: string) => {
    router.push(`/screens/SubjectListScreen?semesterId=${semesterId}`);
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.title}>
        Semesters
      </ThemedText>

      <FlatList
        data={semesters}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <SemesterCard
            semester={item}
            onPress={() => handleSemesterPress(item.id)}
          />
        )}
        style={styles.list}
        showsVerticalScrollIndicator={false}
      />

      {showAddForm ? (
        <ThemedView style={styles.addForm} darkColor="#2a2a2a" lightColor="#f5f5f5">
          <TextInput
            style={[styles.input, { color: textColor }]}
            placeholder="Enter semester name"
            placeholderTextColor={placeholderColor}
            value={newSemesterName}
            onChangeText={setNewSemesterName}
            autoFocus
          />
          <ThemedView style={styles.formButtons}>
            <TouchableOpacity onPress={handleAddSemester} style={styles.addButton}>
              <ThemedText style={styles.addButtonText}>Add</ThemedText>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                setShowAddForm(false);
                setNewSemesterName('');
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