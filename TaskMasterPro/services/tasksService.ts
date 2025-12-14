export type Task = {
  id: string;
  title: string;
  description: string;
  done?: boolean;
};

type TasksDb = Record<string, Task[]>; // key = userId

const defaultSeed: Task[] = [
  { id: '1', title: 'Préparer la réunion', description: 'Compiler les points clés du projet.' },
  { id: '2', title: 'Revue de code', description: 'Relire les PR ouvertes avant jeudi.' },
  { id: '3', title: 'Livraison sprint', description: 'Finaliser et publier la version 1.0.' },
];

let tasksDb: TasksDb = {
  '101': [...defaultSeed], // seed for the default user
};

const ensureUser = (userId: string) => {
  if (!tasksDb[userId]) {
    tasksDb[userId] = [];
  }
};

const delay = (ms = 350) => new Promise((resolve) => setTimeout(resolve, ms));

export const tasksService = {
  async list(userId: string): Promise<Task[]> {
    ensureUser(userId);
    await delay();
    return [...tasksDb[userId]];
  },
  async create(userId: string, input: Omit<Task, 'id'>): Promise<Task> {
    ensureUser(userId);
    await delay();
    const id = (tasksDb[userId].length + 1).toString();
    const task: Task = { id, ...input };
    tasksDb[userId] = [task, ...tasksDb[userId]];
    return task;
  },
  async update(userId: string, id: string, input: Partial<Omit<Task, 'id'>>): Promise<Task> {
    ensureUser(userId);
    await delay();
    let updated: Task | undefined;
    tasksDb[userId] = tasksDb[userId].map((t) => {
      if (t.id === id) {
        updated = { ...t, ...input };
        return updated;
      }
      return t;
    });
    if (!updated) {
      throw new Error('Tâche introuvable');
    }
    return updated;
  },
  async remove(userId: string, id: string): Promise<void> {
    ensureUser(userId);
    await delay();
    tasksDb[userId] = tasksDb[userId].filter((t) => t.id !== id);
  },
};

