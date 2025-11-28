import React, { useState } from 'react';
import { Room, Student, StudentStatus } from '../types';
import * as RoomService from '../services/roomService';
import { HandIcon, LogOutIcon, UsersIcon } from '../components/Icons';

interface StudentDashboardProps {
  room: Room;
  student: Student;
  onLeave: () => void;
}

export const StudentDashboard: React.FC<StudentDashboardProps> = ({ room, student, onLeave }) => {
  const [topic, setTopic] = useState(student.topic || "");

  const handleJoinQueue = (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;
    RoomService.updateStudentStatus(room.code, student.id, StudentStatus.QUEUED, topic);
  };

  const handleLeaveQueue = () => {
    RoomService.updateStudentStatus(room.code, student.id, StudentStatus.IDLE);
    setTopic(""); // clear topic when leaving line? Or keep it? Let's clear to reset.
  };

  // Calculate position
  const queue = room.students.filter(s => s.status === StudentStatus.QUEUED);
  const myPosition = queue.findIndex(s => s.id === student.id) + 1;
  const isBeingHelped = student.status === StudentStatus.BEING_HELPED;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center">
      <header className="w-full bg-white shadow-sm">
        <div className="max-w-md mx-auto px-4 py-4 flex justify-between items-center">
          <div className="font-bold text-brand-700">HelpList</div>
          <button onClick={onLeave} className="text-slate-400 hover:text-slate-600">
            <LogOutIcon className="w-5 h-5" />
          </button>
        </div>
      </header>

      <main className="flex-1 w-full max-w-md p-6 flex flex-col gap-6">
        
        {/* Status Card */}
        <div className="bg-white rounded-2xl shadow-xl shadow-brand-100/50 overflow-hidden">
          <div className={`h-3 w-full ${
            isBeingHelped ? 'bg-green-500' :
            student.status === StudentStatus.QUEUED ? 'bg-brand-500' :
            'bg-slate-300'
          }`} />
          
          <div className="p-8 text-center">
            {isBeingHelped ? (
              <div className="animate-fade-in">
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
                  <UsersIcon className="w-10 h-10" />
                </div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">You're Up!</h2>
                <p className="text-slate-500">The teacher is ready to help you now.</p>
              </div>
            ) : student.status === StudentStatus.QUEUED ? (
              <div>
                 <div className="w-20 h-20 bg-brand-100 text-brand-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl font-bold">{myPosition}</span>
                </div>
                <h2 className="text-xl font-bold text-slate-800 mb-1">In Line</h2>
                <p className="text-slate-500 text-sm mb-6">There are {myPosition - 1} people ahead of you.</p>
                
                <button 
                  onClick={handleLeaveQueue}
                  className="text-sm text-red-500 hover:text-red-600 font-medium underline decoration-red-200 underline-offset-4"
                >
                  Leave the line
                </button>
              </div>
            ) : (
              <div>
                 <div className="w-20 h-20 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center mx-auto mb-4">
                  <UsersIcon className="w-10 h-10" />
                </div>
                <h2 className="text-xl font-bold text-slate-800 mb-2">Waiting Room</h2>
                <p className="text-slate-500 text-sm">Relax here until you need help.</p>
              </div>
            )}
          </div>
        </div>

        {/* Action Area */}
        {!isBeingHelped && student.status === StudentStatus.IDLE && (
          <form onSubmit={handleJoinQueue} className="animate-slide-up">
            <label className="block text-sm font-medium text-slate-700 mb-2">
              What do you need help with?
            </label>
            <div className="relative">
              <textarea 
                value={topic}
                onChange={e => setTopic(e.target.value)}
                placeholder="Ex: I'm stuck on question 4..."
                className="w-full rounded-xl border-slate-200 p-4 pb-12 shadow-sm focus:border-brand-500 focus:ring-brand-500 transition-all resize-none h-32"
                required
              />
              <button 
                type="submit"
                className="absolute bottom-3 right-3 bg-brand-600 hover:bg-brand-700 text-white p-2 rounded-lg shadow-md transition-all flex items-center gap-2 text-sm font-medium pr-4"
              >
                <HandIcon className="w-4 h-4" />
                Ask for Help
              </button>
            </div>
          </form>
        )}

        {/* Room Info */}
        <div className="mt-auto text-center">
           <p className="text-xs text-slate-400">
             Room: <span className="font-mono text-slate-600">{room.code}</span> • Signed in as <strong>{student.name}</strong>
           </p>
        </div>

      </main>
    </div>
  );
};
