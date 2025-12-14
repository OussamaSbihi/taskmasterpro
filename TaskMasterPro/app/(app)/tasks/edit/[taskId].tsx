import { useMemo, useState } from 'react';
import { Alert, StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useAuth } from '@/context/AuthContext';
import { useTasksStore } from '@/store/useTasksStore';

type Params = {
  taskId?: string;
};

export default function EditTaskScreen() {
  const router = useRouter();
  const { taskId } = useLocalSearchParams<Params>();
  const { getById, update } = useTasksStore();
  const { user } = useAuth();

  const task = useMemo(() => getById(taskId), [getById, taskId]);

  const [title, setTitle] = useState(task?.title ?? '');
  const [description, setDescription] = useState(task?.description ?? '');
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    if (!taskId || !user) return;
    if (!title.trim()) {
      Alert.alert('Titre requis', 'Veuillez saisir un titre de tâche.');
      return;
    }
    try {
      setLoading(true);
      await update(String(user.userId), taskId, {
        title: title.trim(),
        description: description.trim(),
      });
      router.back();
    } catch (error) {
      Alert.alert('Erreur', 'Impossible de mettre à jour la tâche.');
    } finally {
      setLoading(false);
    }
  };

  if (!task) {
    return (
      <ThemedView style={styles.container}>
        <ThemedText type="title">Tâche introuvable</ThemedText>
        <ThemedText type="default">La tâche demandée n&apos;existe plus.</ThemedText>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Modifier la tâche</ThemedText>

      <View style={styles.form}>
        <ThemedText type="default">Titre</ThemedText>
        <TextInput
          style={styles.input}
          placeholder="Titre"
          value={title}
          onChangeText={setTitle}
        />

        <ThemedText type="default">Description</ThemedText>
        <TextInput
          style={[styles.input, styles.multiline]}
          placeholder="Description"
          value={description}
          onChangeText={setDescription}
          multiline
        />
      </View>

      <TouchableOpacity style={styles.button} onPress={handleSave} disabled={loading}>
        <ThemedText type="default" style={styles.buttonText}>
          {loading ? 'Sauvegarde...' : 'Enregistrer'}
        </ThemedText>
      </TouchableOpacity>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    gap: 16,
  },
  form: {
    gap: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 10,
    padding: 12,
    backgroundColor: '#fff',
  },
  multiline: {
    minHeight: 120,
    textAlignVertical: 'top',
  },
  button: {
    backgroundColor: '#2563eb',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
  },
});

