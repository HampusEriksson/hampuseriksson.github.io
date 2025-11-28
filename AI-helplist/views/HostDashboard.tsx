import React, { useEffect, useState } from 'react';
import { Room, Student, StudentStatus } from '../types';
import * as RoomService from '../services/roomService';
import * as GeminiService from '../services/geminiService';
import { UsersIcon, HandIcon, CheckIcon, XIcon, SparklesIcon, LogOutIcon } from '../components/Icons';

interface HostDashboardProps {
  room: Room;
  onLeave: () => void;
}

export const HostDashboard: React.FC<HostDashboardProps> = ({ room, onLeave }) => {
  const [aiTip, setAiTip] = useState<{ studentId: string; text: string } | null>(null);
  const [loadingAi, setLoadingAi] = useState<string | null>(null);
  const [queueSummary, setQueueSummary] = useState<string>("");

  const queue = room.students.filter(s => s.status === StudentStatus.QUEUED);
  const inRoom = room.students.filter(s => s.status === StudentStatus.IDLE);
  const beingHelped = room.students.find(s => s.status === StudentStatus.BEING_HELPED);

  // Auto-summarize queue periodically if it gets long
  useEffect(() => {
    if (queue.length > 3) {
      const topics = queue.map(s => s.topic || "General Help");
      GeminiService.summarizeQueue(topics).then(setQueueSummary);
    } else {
      setQueueSummary("");
    }
  }, [queue.length]);

  const handleNext = () => {
    // If someone is being helped, move them back to IDLE or Remove? Let's move to IDLE (Done)
    if (beingHelped) {
      RoomService.updateStudentStatus(room.code, beingHelped.id, StudentStatus.IDLE);
    }
    // Get next
    if (queue.length > 0) {
      RoomService.updateStudentStatus(room.code, queue[0].id, StudentStatus.BEING_HELPED);
    }
    setAiTip(null);
  };

  const handleDone = (studentId: string) => {
    RoomService.updateStudentStatus(room.code, studentId, StudentStatus.IDLE);
    setAiTip(null);
  };

  const handleRemove = (studentId: string) => {
    RoomService.removeStudent(room.code, studentId);
  };

  const handleAskAI = async (student: Student) => {
    setLoadingAi(student.id);
    const tip = await GeminiService.getTeachingAssistantHelp(student.topic || "General Help", student.name);
    setAiTip({ studentId: student.id, text: tip });
    setLoadingAi(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="bg-brand-600 text-white p-2 rounded-lg">
              <UsersIcon className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-bold text-xl text-slate-800">HelpList Host</h1>
              <p className="text-sm text-slate-500">Join Code: <span className="font-mono font-bold text-brand-600 text-lg tracking-wider">{room.code}</span></p>
            </div>
          </div>
          <button 
            onClick={onLeave}
            className="text-slate-400 hover:text-red-500 transition-colors p-2"
            title="End Session"
          >
            <LogOutIcon className="w-6 h-6" />
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-5xl mx-auto w-full p-4 grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Left Column: Active & Queue */}
        <div className="md:col-span-2 space-y-6">
          
          {/* Currently Helping Section */}
          <section className="bg-white rounded-xl shadow-sm border border-brand-100 overflow-hidden">
            <div className="bg-brand-50 px-6 py-4 border-b border-brand-100 flex justify-between items-center">
              <h2 className="font-semibold text-brand-900 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                Now Helping
              </h2>
              {beingHelped && (
                 <button 
                 onClick={() => handleDone(beingHelped.id)}
                 className="text-xs bg-white text-brand-700 px-3 py-1 rounded-full border border-brand-200 hover:bg-brand-50 transition"
               >
                 Mark Done
               </button>
              )}
            </div>
            <div className="p-6 min-h-[160px] flex items-center justify-center">
              {beingHelped ? (
                <div className="w-full">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                       <h3 className="text-3xl font-bold text-slate-800 mb-1">{beingHelped.name}</h3>
                       <p className="text-slate-600 text-lg">{beingHelped.topic || "Needs general assistance"}</p>
                    </div>
                    {/* AI Button for Current Student */}
                    <button 
                      onClick={() => handleAskAI(beingHelped)}
                      disabled={loadingAi === beingHelped.id}
                      className="flex items-center gap-2 text-sm font-medium text-purple-600 bg-purple-50 px-3 py-2 rounded-lg hover:bg-purple-100 transition-colors"
                    >
                      <SparklesIcon className="w-4 h-4" />
                      {loadingAi === beingHelped.id ? "Thinking..." : "AI Assist"}
                    </button>
                  </div>

                  {aiTip && aiTip.studentId === beingHelped.id && (
                    <div className="bg-purple-50 border border-purple-100 p-4 rounded-lg text-purple-800 text-sm animate-fade-in">
                       <p className="font-semibold mb-1 flex items-center gap-2">
                        <SparklesIcon className="w-3 h-3" /> Gemini Suggestion:
                       </p>
                       {aiTip.text}
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-center text-slate-400">
                  <p>No one is currently being helped.</p>
                  {queue.length > 0 && (
                    <button 
                      onClick={handleNext}
                      className="mt-4 bg-brand-600 text-white px-6 py-2 rounded-full font-medium hover:bg-brand-700 transition shadow-lg shadow-brand-200"
                    >
                      Call Next Student
                    </button>
                  )}
                </div>
              )}
            </div>
          </section>

          {/* Queue Section */}
          <section>
            <div className="flex justify-between items-end mb-4">
               <h2 className="text-lg font-semibold text-slate-700">Up Next ({queue.length})</h2>
               {queueSummary && (
                 <span className="text-xs text-purple-600 bg-purple-50 px-2 py-1 rounded border border-purple-100 flex items-center gap-1">
                   <SparklesIcon className="w-3 h-3" /> {queueSummary}
                 </span>
               )}
            </div>
           
            <div className="space-y-3">
              {queue.length === 0 ? (
                <div className="bg-white rounded-xl p-8 text-center text-slate-400 border border-dashed border-slate-200">
                  The queue is empty. Good job!
                </div>
              ) : (
                queue.map((student, idx) => (
                  <div key={student.id} className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex justify-between items-center group hover:border-brand-200 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-500 text-sm">
                        {idx + 1}
                      </div>
                      <div>
                        <h4 className="font-semibold text-slate-800">{student.name}</h4>
                        <p className="text-sm text-slate-500 max-w-md truncate">{student.topic || "Waiting for help..."}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                       {/* AI Preview for queued items */}
                       <button 
                        onClick={() => handleAskAI(student)}
                        className="p-2 text-purple-400 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
                        title="Get AI Context"
                      >
                        <SparklesIcon className="w-4 h-4" />
                      </button>

                      <button 
                        onClick={() => RoomService.updateStudentStatus(room.code, student.id, StudentStatus.BEING_HELPED)}
                        className="p-2 text-green-500 hover:text-green-700 hover:bg-green-50 rounded-lg transition-colors"
                        title="Help Now"
                      >
                         <CheckIcon className="w-5 h-5" />
                      </button>
                      <button 
                        onClick={() => handleRemove(student.id)}
                        className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                        title="Remove"
                      >
                        <XIcon className="w-5 h-5" />
                      </button>
                    </div>

                    {/* Inline AI expansion for queue items if active */}
                    {aiTip && aiTip.studentId === student.id && (
                       <div className="absolute left-0 right-0 top-full mt-2 mx-4 z-20">
                          {/* This would be better as a modal or popover, keeping simple for this structure */}
                       </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </section>
        </div>

        {/* Right Column: Room List */}
        <div className="md:col-span-1">
          <section className="bg-white rounded-xl shadow-sm border border-slate-100 h-full flex flex-col">
            <div className="p-4 border-b border-slate-100 bg-slate-50 rounded-t-xl">
               <h2 className="font-semibold text-slate-700">In the Room ({inRoom.length})</h2>
            </div>
            <div className="p-4 flex-1 overflow-y-auto max-h-[500px]">
              {inRoom.length === 0 ? (
                <p className="text-sm text-slate-400 text-center py-10">Room is empty.</p>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                   {inRoom.map(student => (
                     <div key={student.id} className="bg-slate-50 p-3 rounded-lg text-center border border-slate-100">
                        <div className="w-10 h-10 mx-auto bg-white rounded-full flex items-center justify-center text-slate-600 font-bold shadow-sm mb-2">
                          {student.name.charAt(0).toUpperCase()}
                        </div>
                        <p className="text-sm font-medium text-slate-700 truncate">{student.name}</p>
                     </div>
                   ))}
                </div>
              )}
            </div>
          </section>
        </div>

      </main>

      {/* Quick Modal for AI Tip if it belongs to a queue student (not active one) */}
      {aiTip && queue.find(s => s.id === aiTip.studentId) && (
        <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={() => setAiTip(null)}>
          <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6" onClick={e => e.stopPropagation()}>
            <div className="flex items-center gap-3 mb-4 text-purple-700">
              <SparklesIcon className="w-6 h-6" />
              <h3 className="font-bold text-lg">AI Insight</h3>
            </div>
            <p className="text-slate-600 leading-relaxed">{aiTip.text}</p>
            <div className="mt-6 flex justify-end">
              <button onClick={() => setAiTip(null)} className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-medium transition">
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
