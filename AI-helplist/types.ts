export enum UserRole {
  HOST = 'HOST',
  GUEST = 'GUEST',
}

export enum StudentStatus {
  IDLE = 'IDLE',
  QUEUED = 'QUEUED',
  BEING_HELPED = 'BEING_HELPED',
}

export interface Student {
  id: string;
  name: string;
  status: StudentStatus;
  topic?: string;
  joinedAt: number;
  helpedAt?: number;
}

export interface Room {
  code: string;
  hostId: string;
  createdAt: number;
  students: Student[];
}

export interface AppState {
  currentRoom: Room | null;
  currentUser: {
    id: string;
    role: UserRole;
    name: string;
  } | null;
}
