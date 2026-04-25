export interface SubTask {
  id: string;
  text: string;
  completed: boolean;
}

export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  createdAt: number;
  category: 'work' | 'personal' | 'fitness';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  subTasks?: SubTask[];
  dueDate?: number | null;
}

export interface ProjectPermissions {
  isPublic: boolean;
  allowView: boolean;
  allowMarkDone: boolean;
  allowEdit: boolean;
}

export interface TaskProject {
  id: string;
  title: string;
  ownerId: string;
  ownerEmail?: string;
  createdAt: number;
  tasks: Todo[];
  permissions: ProjectPermissions;
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: 'create' | 'update' | 'delete' | 'list' | 'get' | 'write';
  path: string | null;
  authInfo: {
    userId: string;
    email: string;
    emailVerified: boolean;
    isAnonymous: boolean;
    providerInfo: { providerId: string; displayName: string; email: string; }[];
  }
}
