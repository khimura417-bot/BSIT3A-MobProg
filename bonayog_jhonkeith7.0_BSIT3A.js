//Activity 7: Building a Persistent Notes or To-Do App

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@persistent_notes_v1';

export default function App() {
  const [notes, setNotes] = useState([]);
  const [inputText, setInputText] = useState('');
  const [editingId, setEditingId] = useState(null);

  // READ: Load saved notes from AsyncStorage when the app mounts
  useEffect(() => {
    const loadNotes = async () => {
      try {
        const savedJson = await AsyncStorage.getItem(STORAGE_KEY);
        if (savedJson !== null) {
          const parsedNotes = JSON.parse(savedJson);
          setNotes(parsedNotes);
        }
      } catch (error) {
        console.error('Failed to load notes:', error);
      }
    };

    loadNotes();
  }, []);

  // Helper function to sync state and persist stringified JSON to AsyncStorage
  const saveNotesToStorage = async (updatedNotes) => {
    try {
      setNotes(updatedNotes);
      const jsonValue = JSON.stringify(updatedNotes);
      await AsyncStorage.setItem(STORAGE_KEY, jsonValue);
    } catch (error) {
      console.error('Failed to save notes:', error);
    }
  };

  // CREATE & UPDATE
  const handleSaveNote = () => {
    const trimmed = inputText.trim();
    if (!trimmed) return;

    if (editingId) {
      // UPDATE existing item
      const updatedList = notes.map((item) =>
        item.id === editingId ? { ...item, text: trimmed } : item
      );
      saveNotesToStorage(updatedList);
      setEditingId(null);
    } else {
      // CREATE new item
      const newNote = {
        id: Date.now().toString(),
        text: trimmed,
      };
      saveNotesToStorage([newNote, ...notes]);
    }

    setInputText('');
  };

  // Trigger edit mode for an existing item
  const handleStartEdit = (item) => {
    setEditingId(item.id);
    setInputText(item.text);
  };

  // DELETE
  const handleDeleteNote = (id) => {
    const filteredList = notes.filter((item) => item.id !== id);
    saveNotesToStorage(filteredList);

    if (editingId === id) {
      setEditingId(null);
      setInputText('');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Persistent Notes</Text>

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Write a note..."
          value={inputText}
          onChangeText={setInputText}
        />
        <TouchableOpacity style={styles.saveButton} onPress={handleSaveNote}>
          <Text style={styles.saveButtonText}>
            {editingId ? 'Update' : 'Add'}
          </Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={notes}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No saved notes yet.</Text>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.noteText}>{item.text}</Text>
            <View style={styles.actions}>
              <TouchableOpacity
                style={styles.editBtn}
                onPress={() => handleStartEdit(item)}
              >
                <Text style={styles.actionText}>Edit</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.deleteBtn}
                onPress={() => handleDeleteNote(item.id)}
              >
                <Text style={styles.actionText}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 50,
    backgroundColor: '#f5f5f5',
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  inputRow: {
    flexDirection: 'row',
    marginBottom: 15,
  },
  input: {
    flex: 1,
    backgroundColor: '#ffffff',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 8,
    fontSize: 15,
    marginRight: 8,
  },
  saveButton: {
    backgroundColor: '#2563eb',
    justifyContent: 'center',
    paddingHorizontal: 18,
    borderRadius: 8,
  },
  saveButtonText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 15,
  },
  emptyText: {
    textAlign: 'center',
    color: '#777777',
    marginTop: 30,
    fontSize: 15,
  },
  card: {
    backgroundColor: '#ffffff',
    padding: 14,
    borderRadius: 8,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  noteText: {
    flex: 1,
    fontSize: 15,
    marginRight: 10,
  },
  actions: {
    flexDirection: 'row',
    gap: 6,
  },
  editBtn: {
    backgroundColor: '#f59e0b',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
  },
  deleteBtn: {
    backgroundColor: '#ef4444',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
  },
  actionText: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: '600',
  },
});