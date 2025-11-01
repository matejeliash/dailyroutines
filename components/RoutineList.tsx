import {
  SafeAreaView,
  StyleSheet,
  TextInput,
  Button,
  ScrollView,
} from 'react-native';
import React, { useState, useEffect } from 'react';

import RoutineItem from './RoutineItem';
import { Routine } from '../models/Routine';
import { loadRoutines, saveRoutines } from '../storage/storage';

export default function RoutineList(): JSX.Element {
  // state for storing Routines

  const [routines, setRoutines] = useState<Routine[]>([]);

  const [routineText, setRoutineText] = useState('');

  // Load routines on mount
  useEffect(() => {
    (async () => {
      const saved = await loadRoutines();
      setRoutines(saved);
    })();
  }, []);

  // Save whenever routines change
  useEffect(() => {
    saveRoutines(routines);
  }, [routines]);

  function toggleCompleted(id: number) {
    setRoutines(prev =>
      prev.map(routine => {
        if (routine.id === id) {
          return { ...routine, completed: !routine.completed };
        }
        return routine;
      }),
    );
  }

  function editRoutine(id: number, newText: string) {
    setRoutines(prev =>
      prev.map(routine => {
        if (routine.id === id) {
          return { ...routine, text: newText };
        }
        return routine;
      }),
    );
  }

  function addRoutine(text: string) {
    if (!text.trim()) return; // ignore empty
    setRoutines(prev => {
      const nextId = prev.length ? Math.max(...prev.map(r => r.id)) + 1 : 1;
      const newRoutine: Routine = {
        id: nextId,
        text: text.trim(),
        completed: false,
      };
      return [...prev, newRoutine]; // use [newRoutine, ...prev] to prepend
    });
  }

  function deleteRoutine(id: number) {
    setRoutines(prev => prev.filter(task => task.id !== id));
  }

  return (
    <SafeAreaView style={styles.scroll}>
      <TextInput
        value={routineText}
        style={styles.input}
        onChangeText={text => setRoutineText(text)}
      />

      <Button
        title="Add"
        onPress={() => {
          addRoutine(routineText);
          setRoutineText('');
        }}
      />
      <ScrollView style={styles.container}>
        {routines.map(r => (
          <RoutineItem
            key={r.id}
            routine={r}
            deleteRoutine={deleteRoutine}
            toggleCompleted={toggleCompleted}
            editRoutine={editRoutine}
          />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: '#000000' },
  input: {
    borderWidth: 1,
    borderColor: '#ffffff',
    padding: 8,
    marginVertical: 8,
    color: '#ffffff',
  },
  scroll: { flex: 1 },
});
