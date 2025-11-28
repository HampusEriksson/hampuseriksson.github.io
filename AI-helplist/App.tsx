import React, { useEffect, useState, useCallback } from 'react';
import { Landing } from './views/Landing';
import { HostDashboard } from './views/HostDashboard';
import { StudentDashboard } from './views/StudentDashboard';
import { AppState, UserRole } from './types';
import * as RoomService from './services/roomService';

export default function App() {
  const [appState, setAppState] = useState<AppState>({
    currentRoom: null,
    currentUser: null,
  });

  // Sync state with "backend" (localStorage)
  const refreshRoom = useCallback(() => {
    if (appState.currentRoom) {
      const updated = RoomService.getRoom(appState.currentRoom.code);
      if (updated) {
        setAppState(prev => ({ ...prev, currentRoom: updated }));
      } else {
        // Room was deleted or lost
        setAppState({ currentRoom: null, currentUser: null });
        alert("Room closed or connection lost.");
      }
    }
  }, [appState.currentRoom]);

  useEffect(() => {
    // Poll for updates if in a room (simulating websocket)
    // Also listen for storage events for cross-tab sync
    let interval: number;

    const handleStorageChange = () => {
      refreshRoom();
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('local-storage-update', handleStorageChange);

    if (appState.currentRoom) {
      interval = window.setInterval(refreshRoom, 1000); // Polling every 1s for responsiveness
    }

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('local-storage-update', handleStorageChange);
      if (interval) clearInterval(interval);
    };
  }, [appState.currentRoom, refreshRoom]);

  const handleStartHost = () => {
    const hostId = RoomService.generateId();
    const newRoom = RoomService.createRoom(hostId);
    setAppState({
      currentRoom: newRoom,
      currentUser: { id: hostId, role: UserRole.HOST, name: 'Teacher' }
    });
  };

  const handleJoinRoom = (code: string, name: string) => {
    const result = RoomService.joinRoom(code, name);
    if (result) {
      setAppState({
        currentRoom: result.room,
        currentUser: { id: result.studentId, role: UserRole.GUEST, name }
      });
    } else {
      alert("Room not found! Please check the code.");
    }
  };

  const handleLeave = () => {
    // In a real app we might cleanup user from DB here
    if (appState.currentUser?.role === UserRole.GUEST && appState.currentRoom) {
       RoomService.removeStudent(appState.currentRoom.code, appState.currentUser.id);
    }
    setAppState({ currentRoom: null, currentUser: null });
  };

  // View Routing
  if (!appState.currentRoom || !appState.currentUser) {
    return <Landing onStartHost={handleStartHost} onJoinRoom={handleJoinRoom} />;
  }

  if (appState.currentUser.role === UserRole.HOST) {
    return <HostDashboard room={appState.currentRoom} onLeave={handleLeave} />;
  }

  const student = appState.currentRoom.students.find(s => s.id === appState.currentUser?.id);

  if (!student) {
    // User was removed by host
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-slate-800 mb-2">You were removed</h2>
          <p className="text-slate-500 mb-4">The host has removed you from the session.</p>
          <button onClick={handleLeave} className="bg-brand-600 text-white px-6 py-2 rounded-lg">Go Home</button>
        </div>
      </div>
    );
  }

  return <StudentDashboard room={appState.currentRoom} student={student} onLeave={handleLeave} />;
}
