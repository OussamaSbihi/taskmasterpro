import { useState } from 'react';
import { Alert, StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useAuth } from '@/context/AuthContext';
import { useTasksStore } from '@/store/useTasksStore';

export default function CreateTaskScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const { add } = useTasksStore();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    if (!user) {
      Alert.alert('Non connecté', 'Veuillez vous reconnecter.');
      return;
    }
    if (!title.trim()) {
      Alert.alert('Titre requis', 'Veuillez saisir un titre de tâche.');
      return;
    }
    try {
      setLoading(true);
      await add(String(user.userId), {
        title: title.trim(),
        description: description.trim() || 'Aucune description',
      });
      router.back();
    } catch (error) {
      Alert.alert('Erreur', 'Impossible de créer la tâche.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Nouvelle tâche</ThemedText>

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
          {loading ? 'Création...' : 'Créer'}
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

