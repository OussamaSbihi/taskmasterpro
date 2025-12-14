import { Stack } from 'expo-router';

export default function TasksLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Mes tâches' }} />
      <Stack.Screen name="[taskId]" options={{ title: 'Détails de la tâche' }} />
      <Stack.Screen name="create" options={{ title: 'Créer une tâche' }} />
      <Stack.Screen name="edit/[taskId]" options={{ title: 'Modifier une tâche' }} />
    </Stack>
  );
}

