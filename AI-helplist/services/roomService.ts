import { Room, Student, StudentStatus } from '../types';

// Mock database in localStorage key
const DB_KEY = 'helplist_rooms_db';

// Helper to generate random code
export const generateRoomCode = () => {
  return Math.random().toString(36).substring(2, 8).toUpperCase();
};

export const generateId = () => {
  return Math.random().toString(36).substring(2, 10);
};

// --- Low Level Storage ---

const getRooms = (): Record<string, Room> => {
  const data = localStorage.getItem(DB_KEY);
  return data ? JSON.parse(data) : {};
};

const saveRooms = (rooms: Record<string, Room>) => {
  localStorage.setItem(DB_KEY, JSON.stringify(rooms));
  // Dispatch event for same-tab updates if we were using a hook, 
  // but we primarily rely on window 'storage' event for cross-tab.
  // We will manually trigger a listener callback for the current tab.
  window.dispatchEvent(new Event('local-storage-update'));
};

// --- Actions ---

export const createRoom = (hostId: string): Room => {
  const code = generateRoomCode();
  const newRoom: Room = {
    code,
    hostId,
    createdAt: Date.now(),
    students: []
  };
  const rooms = getRooms();
  rooms[code] = newRoom;
  saveRooms(rooms);
  return newRoom;
};

export const joinRoom = (code: string, studentName: string): { room: Room, studentId: string } | null => {
  const rooms = getRooms();
  const room = rooms[code];
  if (!room) return null;

  const newStudent: Student = {
    id: generateId(),
    name: studentName,
    status: StudentStatus.IDLE,
    joinedAt: Date.now()
  };

  room.students.push(newStudent);
  saveRooms(rooms);
  return { room, studentId: newStudent.id };
};

export const getRoom = (code: string): Room | null => {
  const rooms = getRooms();
  return rooms[code] || null;
};

export const updateStudentStatus = (
  code: string, 
  studentId: string, 
  status: StudentStatus, 
  topic?: string
) => {
  const rooms = getRooms();
  const room = rooms[code];
  if (!room) return;

  const student = room.students.find(s => s.id === studentId);
  if (student) {
    student.status = status;
    if (topic !== undefined) student.topic = topic;
    if (status === StudentStatus.BEING_HELPED) student.helpedAt = Date.now();
  }
  saveRooms(rooms);
};

export const removeStudent = (code: string, studentId: string) => {
  const rooms = getRooms();
  const room = rooms[code];
  if (!room) return;

  room.students = room.students.filter(s => s.id !== studentId);
  saveRooms(rooms);
};
