import { StyleSheet, View, Text, Button, Modal, TextInput } from 'react-native';
import Checkbox from '@react-native-community/checkbox'; // or use built-in if available
import { Routine } from '../models/Routine';

import React, { useState } from 'react';

type Props = {
  routine: Routine;
  deleteRoutine: (id: number) => void;
  toggleCompleted: (id: number) => void;
  editRoutine: (id: number, newText: string) => void;
};

export default function RoutineItem({
  routine,
  deleteRoutine,
  toggleCompleted,
  editRoutine,
}: Props): JSX.Element {
  const [modalVisible, setModalVisible] = useState(false);
  const [newText, setNewText] = useState(routine.text);

  return (
    <View style={styles.row}>
      <Checkbox
        value={routine.completed}
        onValueChange={() => toggleCompleted(routine.id)}
        tintColors={{ true: '#2196F3', false: '#999' }}
        style={styles.checkbox}
      />
      <Text style={[styles.text, routine.completed && styles.completed]}>
        {routine.text}
      </Text>
      <Button title=" ❌ " onPress={() => deleteRoutine(routine.id)} />
      <Button title=" ✏️ " onPress={() => setModalVisible(true)} />

      <Modal animationType="slide" transparent={true} visible={modalVisible}>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Edit routine</Text>
            <TextInput
              style={styles.input}
              value={newText}
              onChangeText={setNewText}
            />
            <Button
              title="Save"
              onPress={() => {
                editRoutine(routine.id, newText);
                setModalVisible(false);
              }}
            />
            <Button
              title="Cancel"
              onPress={() => {
                setModalVisible(false);
              }}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    flexShrink: 1,
    backgroundColor: '#222222',
    padding: 5,
    borderRadius: 10,
  },
  checkbox: { marginRight: 8, padding: 20 },
  button: { padding: 20 },
  text: { flex: 1, fontSize: 16, color: '#ffffff', marginRight: 10 },
  completed: { textDecorationLine: 'line-through' },

  input: {
    borderWidth: 1,
    borderColor: '#ffffff',
    padding: 8,
    marginVertical: 8,
    color: '#ffffff',
  },

  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  modalContent: {
    backgroundColor: 'rgba(10,10,10,1)',
    justifyContent: 'center',
    width: '80%',
    padding: 50,
  },

  modalTitle: {
    color: '#ffffff',
  },
});
