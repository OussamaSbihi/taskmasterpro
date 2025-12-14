import { useEffect } from 'react';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';

import { TaskCard } from '@/components/TaskCard';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useAuth } from '@/context/AuthContext';
import { useTasksStore } from '@/store/useTasksStore';

export default function TasksScreen() {
  const { user } = useAuth();
  const router = useRouter();
  const { tasks, status, load } = useTasksStore();

  useEffect(() => {
    if (user && status === 'idle' && tasks.length === 0) {
      load(String(user.userId));
    }
  }, [load, status, tasks.length, user]);

  const openDetails = (taskId: string) => {
    router.push({ pathname: '/(app)/tasks/[taskId]', params: { taskId } });
  };

  const goToCreate = () => router.push('/(app)/tasks/create');

  return (
    <ThemedView style={styles.container}>
      <View style={styles.header}>
        <ThemedText type="title">Mes tâches</ThemedText>
        {user ? (
          <ThemedText type="default" style={styles.userInfo}>
            Connecté en tant que #{user.userId} ({user.role})
          </ThemedText>
        ) : null}
      </View>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TaskCard
            title={item.title}
            description={item.description}
            onPress={() => openDetails(item.id)}
          />
        )}
        ListEmptyComponent={
          <ThemedText type="default" style={styles.empty}>
            {status === 'loading'
              ? 'Chargement...'
              : user
                ? 'Aucune tâche pour le moment.'
                : 'Connectez-vous pour voir vos tâches.'}
          </ThemedText>
        }
        contentContainerStyle={[styles.list, tasks.length === 0 && { flex: 1, justifyContent: 'center' }]}
      />

      <Pressable style={styles.fab} onPress={goToCreate}>
        <Ionicons name="add" size={28} color="#fff" />
      </Pressable>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    gap: 12,
  },
  header: {
    gap: 4,
  },
  list: {
    paddingVertical: 8,
  },
  userInfo: {
    color: '#4b5563',
  },
  empty: {
    textAlign: 'center',
    color: '#6b7280',
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 24,
    backgroundColor: '#2563eb',
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    elevation: 6,
  },
});

