import { useState } from 'react';
import { StyleSheet, Switch, Text, View } from 'react-native';

type TaskItemProps = {
  title: string;
  initialDone?: boolean;
};

export function TaskItem({ title, initialDone = false }: TaskItemProps) {
  const [done, setDone] = useState(initialDone);

  return (
    <View style={styles.container}>
      <Text style={[styles.title, done && styles.titleDone]}>{title}</Text>
      <Switch value={done} onValueChange={setDone} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 12,
    borderRadius: 10,
    backgroundColor: '#f3f4f6',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  titleDone: {
    color: '#6b7280',
    textDecorationLine: 'line-through',
  },
});

