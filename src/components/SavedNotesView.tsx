import React, { useState } from "react";
import { SavedNote } from "../types";
import { BookOpen, Clipboard, Download, Plus, Trash2, Edit, Sparkles } from "lucide-react";

export function SavedNotesView() {
  const [notes, setNotes] = useState<SavedNote[]>([
    {
      id: "note-1",
      title: "C++ Memory Management Fundamentals",
      topic: "C++ High Performance Systems",
      content: "Pointers refer directly to memory stack address integers using &. Allocations on Heap must be explicitly deleted: int* arr = new int(10); delete arr; to protect compiler leaks.",
      date: "May 27, 2026"
    },
    {
      id: "note-2",
      title: "Tensor Self Attention Matrix",
      topic: "AI & Deep Learning Mastery",
      content: "Softmax equation: softmax(Q * K^T / sqrt(d_k)) * V is the backpropagation pivot of transformer models. Scale denominator blocks gradients from vanishing when Q & K sizing increases.",
      date: "May 27, 2026"
    }
  ]);
  const [activeNote, setActiveNote] = useState<SavedNote | null>(notes[0]);
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState("");
  const [editTopic, setEditTopic] = useState("");
  const [editContent, setEditContent] = useState("");

  const handleSelectNote = (note: SavedNote) => {
    setActiveNote(note);
    setIsEditing(false);
  };

  const handleCreateNote = () => {
    const freshNote: SavedNote = {
      id: `note-${Date.now()}`,
      title: "Untitled Study Note",
      topic: "Python Core",
      content: "Use this space to transcribe conceptual walk-throughs and terminal outputs.",
      date: new Date().toLocaleDateString()
    };
    setNotes([freshNote, ...notes]);
    setActiveNote(freshNote);
    setIsEditing(true);
    setEditTitle(freshNote.title);
    setEditTopic(freshNote.topic);
    setEditContent(freshNote.content);
  };

  const handleSaveEdit = () => {
    if (!activeNote) return;
    const updated = notes.map(n => {
      if (n.id === activeNote.id) {
        return { ...n, title: editTitle, topic: editTopic, content: editContent };
      }
      return n;
    });
    setNotes(updated);
    setActiveNote({ ...activeNote, title: editTitle, topic: editTopic, content: editContent });
    setIsEditing(false);
  };

  const handleDeleteNote = (id: string) => {
    const remains = notes.filter(n => n.id !== id);
    setNotes(remains);
    if (activeNote?.id === id) {
      setActiveNote(remains[0] || null);
    }
  };

  const handleDownloadNote = (note: SavedNote) => {
    const fileContent = `## ${note.title}\n\n**Topic:** ${note.topic}\n**Captured Date:** ${note.date}\n\n---\n\n${note.content}`;
    const fileBlob = new Blob([fileContent], { type: "text/markdown" });
    const fileUrl = URL.createObjectURL(fileBlob);
    const trigger = document.createElement("a");
    trigger.href = fileUrl;
    trigger.download = `${note.title.toLowerCase().replace(/[^a-z0-9]/g, "-")}.md`;
    trigger.click();
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6" id="saved-notes-panel">
      {/* Sidebar List of active note cards */}
      <div className="lg:col-span-1 border border-slate-900 rounded-xl bg-slate-950/50 p-3 space-y-3 flex flex-col justify-between h-[58vh]">
        <div>
          <div className="flex justify-between items-center px-1 mb-2.5">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5 animate-pulse">
              <BookOpen className="w-3.5 h-3.5 text-cyan-400" /> Digital Binder
            </h3>

            <button
              onClick={handleCreateNote}
              className="p-1 rounded bg-cyan-950/40 border border-cyan-500/30 text-cyan-400 hover:text-white transition cursor-pointer"
              title="Add a fresh study node"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-2 overflow-y-auto h-[44vh] pr-1">
            {notes.map((note) => {
              const isSelected = note.id === activeNote?.id;
              return (
                <div
                  key={note.id}
                  onClick={() => handleSelectNote(note)}
                  className={`p-3 rounded-lg border text-left transition duration-200 cursor-pointer flex justify-between items-start group ${
                    isSelected 
                      ? "border-cyan-500/50 bg-cyan-950/15" 
                      : "border-slate-900 bg-slate-900/30 hover:border-slate-800"
                  }`}
                >
                  <div className="space-y-1.5 truncate flex-1">
                    <span className="text-[9px] font-mono text-cyan-400 uppercase">{note.topic}</span>
                    <h4 className="text-xs font-bold text-white truncate leading-snug">{note.title}</h4>
                    <span className="text-[9px] text-slate-500 font-mono italic block">{note.date}</span>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteNote(note.id);
                    }}
                    className="text-slate-600 hover:text-red-400 opacity-0 group-hover:opacity-100 transition duration-150 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Detail study note editor focus area */}
      <div className="lg:col-span-2 space-y-4">
        {activeNote ? (
          <div className="p-5 border border-slate-800 rounded-xl bg-slate-950/35 space-y-4">
            {isEditing ? (
              <div className="space-y-3" id="edit-form-notes">
                <div>
                  <label className="block text-[10px] text-slate-500 uppercase font-mono">Note Title</label>
                  <input
                    type="text"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    className="w-full text-xs p-2.5 rounded border border-slate-800 bg-slate-900 text-slate-200 outline-none focus:border-cyan-500/50"
                  />
                </div>

                <div>
                  <label className="block text-[10px] text-slate-500 uppercase font-mono">Topic Domain</label>
                  <input
                    type="text"
                    value={editTopic}
                    onChange={(e) => setEditTopic(e.target.value)}
                    className="w-full text-xs p-2.5 rounded border border-slate-800 bg-slate-900 text-slate-200 outline-none focus:border-cyan-500/50"
                  />
                </div>

                <div>
                  <label className="block text-[10px] text-slate-500 uppercase font-mono">Content Log</label>
                  <textarea
                    rows={8}
                    value={editContent}
                    onChange={(e) => setEditContent(e.target.value)}
                    className="w-full text-xs p-2.5 rounded border border-slate-800 bg-slate-900 text-slate-200 outline-none focus:border-cyan-500/50 resize-none font-mono leading-relaxed"
                  />
                </div>

                <div className="flex gap-2 justify-end pt-2">
                  <button
                    onClick={() => setIsEditing(false)}
                    className="px-3 py-1.5 rounded border border-slate-800 hover:bg-slate-900 text-slate-400 text-xs font-mono cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSaveEdit}
                    className="px-4 py-1.5 rounded bg-cyan-900/40 border border-cyan-500/55 text-cyan-300 hover:text-white transition text-xs font-mono font-bold cursor-pointer"
                  >
                    Commit Node
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4 animate-fadeIn">
                <div className="flex justify-between items-start border-b border-slate-900 pb-3">
                  <div>
                    <span className="text-[9px] font-mono text-cyan-400 bg-cyan-950/40 px-2 py-0.5 border border-cyan-500/30 rounded-full">
                      {activeNote.topic}
                    </span>
                    <h2 className="text-base font-extrabold text-white mt-2">{activeNote.title}</h2>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setIsEditing(true);
                        setEditTitle(activeNote.title);
                        setEditTopic(activeNote.topic);
                        setEditContent(activeNote.content);
                      }}
                      className="p-1.5 rounded bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition cursor-pointer"
                      title="Edit annotation card"
                    >
                      <Edit className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={() => handleDownloadNote(activeNote)}
                      className="p-1.5 rounded bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition cursor-pointer"
                      title="Download as Markdown"
                    >
                      <Download className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="p-4 rounded-lg bg-[#070b14] border border-slate-900 font-mono text-xs text-slate-300 leading-relaxed whitespace-pre-wrap">
                  {activeNote.content}
                </div>

                <div className="flex items-center gap-1.5 text-[10px] text-slate-500 font-mono">
                  <span>Last synchronized:</span>
                  <span>{activeNote.date}</span>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="h-[40vh] border border-slate-900 rounded-xl bg-slate-950/20 flex flex-col items-center justify-center text-center p-6 space-y-3">
            <Sparkles className="w-8 h-8 text-slate-600 animate-pulse" />
            <div>
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">No study note focused</h3>
              <p className="text-[10px] text-slate-400 mt-1">Pick an item in the left cabinet binder or synthesize a fresh one.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
