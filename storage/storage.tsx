import AsyncStorage from '@react-native-async-storage/async-storage';

import { Routine } from '../models/Routine';

const STORAGE_KEY: string = '@routine';

export async function saveRoutines(routines: Routine[]): Promise<void> {
  try {
    const jsonValue = JSON.stringify(routines);
    await AsyncStorage.setItem(STORAGE_KEY, jsonValue);
  } catch (e) {
    console.error('failed to save routines', e);
  }
}

export async function loadRoutines(): Promise<Routine[]> {
  try {
    const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (e) {
    console.error('Failed to load routines', e);
    return [];
  }
}
