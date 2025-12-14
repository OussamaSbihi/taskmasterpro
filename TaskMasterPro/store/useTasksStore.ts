import { create } from 'zustand';

import { tasksService, type Task } from '@/services/tasksService';

type Status = 'idle' | 'loading' | 'error';

type State = {
  tasks: Task[];
  status: Status;
  error?: string;
};

type Actions = {
  load: (userId: string) => Promise<void>;
  add: (userId: string, input: Omit<Task, 'id'>) => Promise<Task>;
  update: (userId: string, id: string, input: Partial<Omit<Task, 'id'>>) => Promise<Task>;
  remove: (userId: string, id: string) => Promise<void>;
  getById: (id?: string) => Task | undefined;
  reset: () => void;
};

export const useTasksStore = create<State & Actions>((set, get) => ({
  tasks: [],
  status: 'idle',
  error: undefined,

  load: async (userId) => {
    set({ status: 'loading', error: undefined });
    try {
      const tasks = await tasksService.list(userId);
      set({ tasks, status: 'idle' });
    } catch (error) {
      set({ status: 'error', error: (error as Error).message });
    }
  },

  add: async (userId, input) => {
    const task = await tasksService.create(userId, input);
    set({ tasks: [task, ...get().tasks] });
    return task;
  },

  update: async (userId, id, input) => {
    const updated = await tasksService.update(userId, id, input);
    set({
      tasks: get().tasks.map((t) => (t.id === id ? updated : t)),
    });
    return updated;
  },

  remove: async (userId, id) => {
    await tasksService.remove(userId, id);
    set({ tasks: get().tasks.filter((t) => t.id !== id) });
  },

  getById: (id) => get().tasks.find((t) => t.id === id),

  reset: () => set({ tasks: [], status: 'idle', error: undefined }),
}));

