import { Alert, StyleSheet, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';

import { TaskItem } from '@/components/TaskItem';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useAuth } from '@/context/AuthContext';
import { useTasksStore } from '@/store/useTasksStore';

type Params = {
  taskId?: string;
};

export default function TaskDetailsScreen() {
  const router = useRouter();
  const { taskId } = useLocalSearchParams<Params>();
  const { user } = useAuth();
  const { getById, remove } = useTasksStore();

  const task = getById(taskId);

  const handleDelete = async () => {
    if (!taskId || !user) return;
    try {
      await remove(String(user.userId), taskId);
      router.back();
    } catch (error) {
      Alert.alert('Suppression impossible', 'Une erreur est survenue.');
    }
  };

  const goToEdit = () => {
    if (!taskId) return;
    router.push({ pathname: '/(app)/tasks/edit/[taskId]', params: { taskId } });
  };

  if (!task) {
    return (
      <ThemedView style={styles.container}>
        <ThemedText type="title">Tâche introuvable</ThemedText>
        <ThemedText type="default">La tâche demandée n&apos;existe plus.</ThemedText>
        <ThemedText
          type="link"
          onPress={() => router.back()}
          style={{ marginTop: 12, color: '#2563eb' }}
        >
          Retour à la liste
        </ThemedText>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">{task.title}</ThemedText>
      <ThemedText type="default" style={styles.description}>
        ID de la tâche : {task.id}
      </ThemedText>
      <ThemedText type="default" style={styles.description}>
        {task.description}
      </ThemedText>

      <View style={styles.section}>
        <ThemedText type="subtitle">Sous-tâches</ThemedText>
        <TaskItem title="Valider les besoins" />
        <TaskItem title="Notifier l'équipe" initialDone />
      </View>

      <View style={styles.actions}>
        <ThemedText type="link" onPress={goToEdit} style={{ color: '#2563eb' }}>
          Modifier
        </ThemedText>
        <ThemedText type="link" onPress={handleDelete} style={{ color: '#ef4444' }}>
          Supprimer
        </ThemedText>
        <ThemedText
          type="link"
          onPress={() => router.back()}
          style={{ color: '#6b7280' }}
        >
          Retour
        </ThemedText>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    gap: 12,
  },
  description: {
    color: '#374151',
  },
  section: {
    marginTop: 16,
    gap: 10,
  },
  actions: {
    marginTop: 16,
    flexDirection: 'row',
    gap: 20,
  },
});

