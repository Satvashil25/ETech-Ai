import React, { useState } from "react";
import { 
  BookOpen, Code, Lightbulb, Play, RotateCcw, CheckCircle, 
  XCircle, ArrowRight, Brain, Terminal, Cpu, Clock, Award
} from "lucide-react";
import { Course, Lesson } from "../types";
import { coursesData } from "../coursesData";

interface CourseViewerViewProps {
  onLoadCodeToPlayground: (code: string, language: string) => void;
  onNavigate: (tabName: string) => void;
}

export function CourseViewerView({ onLoadCodeToPlayground, onNavigate }: CourseViewerViewProps) {
  const [selectedCourse, setSelectedCourse] = useState<Course>(coursesData[0]);
  const [selectedLesson, setSelectedLesson] = useState<Lesson>(coursesData[0].lessons[0]);
  
  // Interactive Quiz state
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizOutput, setQuizOutput] = useState<{ correct: boolean; msg: string } | null>(null);

  const handleSelectCourse = (courseId: string) => {
    const course = coursesData.find(c => c.id === courseId);
    if (course) {
      setSelectedCourse(course);
      setSelectedLesson(course.lessons[0]);
      resetQuizState();
    }
  };

  const handleSelectLesson = (lesson: Lesson) => {
    setSelectedLesson(lesson);
    resetQuizState();
  };

  const resetQuizState = () => {
    setSelectedAnswer(null);
    setQuizSubmitted(false);
    setQuizOutput(null);
  };

  const handleSubmitQuiz = () => {
    if (selectedAnswer === null || !selectedLesson.quiz) return;
    const isCorrect = selectedAnswer === selectedLesson.quiz.answerIndex;
    setQuizSubmitted(true);
    setQuizOutput({
      correct: isCorrect,
      msg: isCorrect 
        ? `Verification Passed! ${selectedLesson.quiz.explanation}`
        : `Diagnostic Flag: That is incorrect. ${selectedLesson.quiz.explanation}`
    });
  };

  const moveCodeToWorkspace = () => {
    if (selectedLesson.codeExample) {
      onLoadCodeToPlayground(selectedLesson.codeExample, selectedLesson.codeLanguage || "python");
      onNavigate("Code Playground");
    }
  };

  const getCourseIcon = (iconName: string) => {
    switch (iconName) {
      case "Terminal": return <Terminal className="w-5 h-5 text-cyan-400" />;
      case "BrainCircuits": return <Brain className="w-5 h-5 text-purple-400" />;
      case "Cpu": return <Cpu className="w-5 h-5 text-indigo-400" />;
      default: return <BookOpen className="w-5 h-5 text-slate-400" />;
    }
  };

  return (
    <div className="space-y-6" id="course-viewer-layout">
      {/* Horizontal Course Selector Menu */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {coursesData.map((course) => {
          const isActive = course.id === selectedCourse.id;
          return (
            <button
              key={course.id}
              onClick={() => handleSelectCourse(course.id)}
              className={`p-4 rounded-xl text-left border transition cursor-pointer flex flex-col justify-between ${
                isActive 
                  ? "border-cyan-500/50 bg-cyan-950/20 shadow-[0_0_15px_rgba(6,182,212,0.15)]" 
                  : "border-slate-800 bg-slate-950/40 hover:border-slate-700 hover:bg-slate-900/30"
              }`}
            >
              <div className="flex justify-between items-start w-full">
                {getCourseIcon(course.iconName)}
                <span className="text-[9px] font-mono text-slate-500 bg-slate-900 px-1.5 py-0.5 rounded border border-slate-800">
                  {course.difficulty}
                </span>
              </div>
              <div className="mt-3">
                <h3 className="text-xs font-bold text-white leading-relaxed">{course.title}</h3>
                <p className="text-[10px] text-slate-400 mt-1 line-clamp-1">{course.description}</p>
              </div>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left Lesson Navigation Drawer inside Course */}
        <div className="lg:col-span-1 border border-slate-900 rounded-xl bg-slate-950/50 p-3 h-[58vh] overflow-y-auto space-y-2">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider px-2 py-1 flex items-center gap-1">
            <BookOpen className="w-3.5 h-3.5 text-cyan-400" /> Syllabus Modules
          </h3>

          <div className="space-y-2 pt-1">
            {selectedCourse.lessons.map((lesson) => {
              const isCurrent = lesson.id === selectedLesson.id;
              return (
                <button
                  key={lesson.id}
                  onClick={() => handleSelectLesson(lesson)}
                  className={`w-full text-left p-2.5 rounded-lg border text-xs transition flex flex-col justify-between cursor-pointer ${
                    isCurrent 
                      ? "border-purple-500/50 bg-purple-950/20 text-white font-medium" 
                      : "border-slate-900/40 bg-transparent text-slate-400 hover:text-white hover:bg-slate-900/20"
                  }`}
                >
                  <span className="font-semibold block truncate">{lesson.title}</span>
                  <div className="flex justify-between items-center text-[9px] text-slate-500 mt-2 font-mono">
                    <span className="flex items-center gap-1"><Clock className="w-2.5 h-2.5" /> {lesson.duration}</span>
                    <span>{lesson.difficulty}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Center/Right Study Workspace with interactive lesson details */}
        <div className="lg:col-span-3 space-y-6">
          <div className="p-5 border border-slate-800/80 rounded-xl bg-slate-950/35 space-y-5">
            {/* Header info */}
            <div className="flex flex-col sm:flex-row justify-between items-start gap-2 border-b border-slate-900 pb-4">
              <div>
                <span className="text-[9px] font-mono text-cyan-400 bg-cyan-950/40 px-2 py-1 border border-cyan-500/30 rounded-full">
                  Module {selectedLesson.id.toUpperCase()}
                </span>
                <h2 className="text-lg font-extrabold text-white mt-2">{selectedLesson.title}</h2>
              </div>

              <div className="flex gap-2">
                {selectedLesson.codeExample && (
                  <button
                    type="button"
                    onClick={moveCodeToWorkspace}
                    className="px-3 py-1.5 rounded-lg border border-purple-400/50 hover:bg-purple-900/20 text-purple-300 text-xs font-bold transition flex items-center gap-1.5 cursor-pointer"
                  >
                    <Code className="w-3.5 h-3.5" /> Workspace Loader
                  </button>
                )}
              </div>
            </div>

            {/* Core learning topics lists */}
            <div className="text-xs text-slate-300 space-y-3 leading-relaxed whitespace-pre-wrap">
              <div dangerouslySetInnerHTML={{ __html: selectedLesson.markdownContent
                .replace(/^### (.*$)/gim, '<h3 class="text-white font-bold text-sm mt-4 mb-2">$1</h3>')
                .replace(/^#### (.*$)/gim, '<h4 class="text-cyan-400 font-bold ml-1 text-xs mt-3 mb-1">$1</h4>')
                .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                .replace(/`(.*?)`/g, '<code class="bg-slate-900 text-purple-300 px-1 py-0.5 rounded border border-slate-800 font-mono">$1</code>')
              }} />
            </div>

            {/* Lesson Code Example view */}
            {selectedLesson.codeExample && (
              <div className="space-y-2 border border-slate-900 rounded-lg overflow-hidden bg-slate-950">
                <div className="flex justify-between items-center bg-slate-900 px-3 py-1.5 border-b border-slate-950 text-[10px] font-mono">
                  <span className="text-slate-400 flex items-center gap-1"><Terminal className="w-3 h-3 text-cyan-400" /> Lesson Code Segment ({selectedLesson.codeLanguage})</span>
                  <button
                    type="button"
                    onClick={() => navigator.clipboard.writeText(selectedLesson.codeExample || "")}
                    className="text-slate-400 hover:text-white transition cursor-pointer"
                  >
                    Copy
                  </button>
                </div>
                <pre className="p-4 text-xs font-mono text-slate-300 overflow-x-auto leading-relaxed bg-[#0a0f1d]">
                  <code>{selectedLesson.codeExample}</code>
                </pre>
              </div>
            )}

            {/* Core Concepts index */}
            <div className="p-3 bg-slate-900/40 border border-slate-900 rounded-lg space-y-2">
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block">Checklist of Acquired Concept Blocks:</span>
              <div className="flex flex-wrap gap-2">
                {selectedLesson.concepts.map((concept, cIdx) => (
                  <span key={cIdx} className="text-xs bg-slate-950 px-2.5 py-1 border border-slate-800 rounded-lg text-slate-300 flex items-center gap-1">
                    <CheckCircle className="w-3 h-3 text-emerald-400" /> {concept}
                  </span>
                ))}
              </div>
            </div>

            {/* Embed Educational Quiz */}
            {selectedLesson.quiz && (
              <div className="p-4 rounded-xl border border-purple-950/30 bg-purple-950/5/10 backdrop-blur-md space-y-4">
                <h3 className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                  <Brain className="w-4 h-4 text-purple-400" /> Interactive ETech Competency Check
                </h3>

                <p className="text-xs text-white font-medium">{selectedLesson.quiz.question}</p>

                <div className="space-y-2">
                  {selectedLesson.quiz.options.map((opt, oIdx) => {
                    const isSelected = selectedAnswer === oIdx;
                    return (
                      <button
                        key={oIdx}
                        type="button"
                        onClick={() => !quizSubmitted && setSelectedAnswer(oIdx)}
                        disabled={quizSubmitted}
                        className={`w-full text-left p-2.5 rounded text-xs border transition cursor-pointer flex justify-between items-center ${
                          isSelected 
                            ? "border-purple-400/50 bg-purple-900/20 text-purple-200"
                            : "border-slate-800 bg-slate-900/40 text-slate-400 hover:text-white"
                        }`}
                      >
                        <span>{opt}</span>
                        {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-ping" />}
                      </button>
                    );
                  })}
                </div>

                {!quizSubmitted ? (
                  <button
                    type="button"
                    onClick={handleSubmitQuiz}
                    disabled={selectedAnswer === null}
                    className="w-full py-2 rounded text-xs bg-purple-900/40 hover:bg-purple-800/80 text-purple-300 border border-purple-500/50 font-bold transition disabled:opacity-40 cursor-pointer text-center"
                  >
                    Verify Answer Matrix
                  </button>
                ) : (
                  <div className="space-y-3">
                    <div className={`p-3 rounded text-xs flex gap-2 border ${
                      quizOutput?.correct 
                        ? "bg-emerald-950/30 border-emerald-500/30 text-emerald-300"
                        : "bg-red-950/30 border-red-500/30 text-red-300"
                    }`}>
                      {quizOutput?.correct ? <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" /> : <XCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />}
                      <p>{quizOutput?.msg}</p>
                    </div>

                    <button
                      type="button"
                      onClick={resetQuizState}
                      className="text-[10px] font-mono text-purple-300 hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3" /> Attempt Diagnostic Node Again
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
