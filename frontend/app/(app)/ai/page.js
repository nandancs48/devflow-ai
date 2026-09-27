"use client";

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getAllUserProjects } from "@/services/projectService";
import {
  generateTasks,
  importTasks,
  generateSprintPlan,
  summarizeMeeting,
  explainError,
} from "@/services/aiService";
import {
  Bot,
  Sparkles,
  ListTodo,
  Bug,
  FileText,
  CalendarDays,
  ArrowRight,
  Check,
  Copy,
  Plus,
  Zap,
  CheckCircle2,
  AlertCircle,
  Clock,
  Layers,
} from "lucide-react";
import toast from "react-hot-toast";

export default function AICenterPage() {
  const [activeTab, setActiveTab] = useState("task-generator");
  const queryClient = useQueryClient();

  // Fetch projects for target import
  const { data: projects = [] } = useQuery({
    queryKey: ["allUserProjects"],
    queryFn: getAllUserProjects,
  });

  // State: Task Generator
  const [taskPrompt, setTaskPrompt] = useState("");
  const [targetProjectId, setTargetProjectId] = useState("");
  const [generatedTasks, setGeneratedTasks] = useState([]);
  const [selectedTaskIndices, setSelectedTaskIndices] = useState(new Set());

  // State: Bug Analyzer
  const [errorInput, setErrorInput] = useState("");
  const [codeSnippet, setCodeSnippet] = useState("");
  const [errorAnalysis, setErrorAnalysis] = useState("");

  // State: Meeting Summarizer
  const [meetingNotes, setMeetingNotes] = useState("");
  const [meetingSummary, setMeetingSummary] = useState("");

  // State: Sprint Planner
  const [sprintProject, setSprintProject] = useState("");
  const [sprintDuration, setSprintDuration] = useState("2 weeks");
  const [sprintPlan, setSprintPlan] = useState("");

  // Mutations
  const taskGenMutation = useMutation({
    mutationFn: generateTasks,
    onSuccess: (data) => {
      const list = data.taskList || [];
      setGeneratedTasks(list);
      // Select all by default
      setSelectedTaskIndices(new Set(list.map((_, i) => i)));
      toast.success(`Generated ${list.length} implementation tasks!`);
    },
    onError: () => toast.error("Failed to generate tasks with AI"),
  });

  const importTasksMutation = useMutation({
    mutationFn: importTasks,
    onSuccess: (data) => {
      toast.success(data.message || "Tasks imported into Kanban board!");
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      queryClient.invalidateQueries({ queryKey: ["allUserTasks"] });
      setGeneratedTasks([]);
      setSelectedTaskIndices(new Set());
    },
    onError: () => toast.error("Failed to import tasks"),
  });

  const errorMutation = useMutation({
    mutationFn: explainError,
    onSuccess: (data) => {
      setErrorAnalysis(data.explanation);
      toast.success("Error analyzed successfully!");
    },
    onError: () => toast.error("Failed to analyze error"),
  });

  const summaryMutation = useMutation({
    mutationFn: summarizeMeeting,
    onSuccess: (data) => {
      setMeetingSummary(data.summary);
      toast.success("Meeting summarized successfully!");
    },
    onError: () => toast.error("Failed to summarize meeting"),
  });

  const sprintMutation = useMutation({
    mutationFn: generateSprintPlan,
    onSuccess: (data) => {
      setSprintPlan(data.sprintPlan);
      toast.success("Sprint plan generated!");
    },
    onError: () => toast.error("Failed to generate sprint plan"),
  });

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard!");
  };

  const handleToggleTask = (index) => {
    const next = new Set(selectedTaskIndices);
    if (next.has(index)) next.delete(index);
    else next.add(index);
    setSelectedTaskIndices(next);
  };

  const handleImport = () => {
    if (!targetProjectId) {
      toast.error("Please select a project to import tasks into");
      return;
    }
    const tasksToImport = generatedTasks.filter((_, idx) => selectedTaskIndices.has(idx));
    if (tasksToImport.length === 0) {
      toast.error("Please select at least one task to import");
      return;
    }
    importTasksMutation.mutate({
      projectId: targetProjectId,
      tasks: tasksToImport,
    });
  };

  const tabs = [
    { id: "task-generator", label: "Task Generator", icon: ListTodo, desc: "Decompose features into Kanban tasks" },
    { id: "bug-analyzer", label: "Bug & Error Analyzer", icon: Bug, desc: "Diagnose stack traces and code issues" },
    { id: "meeting-summarizer", label: "Meeting Summarizer", icon: FileText, desc: "Extract action items and decisions" },
    { id: "sprint-planner", label: "Sprint Planner", icon: CalendarDays, desc: "Generate agile sprint roadmaps" },
  ];

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-2xl border border-cyan-500/20 bg-gradient-to-r from-slate-900 via-slate-900 to-cyan-950/30 p-6 sm:p-8">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500 text-slate-950 font-bold shadow-lg shadow-cyan-500/20">
                <Bot size={22} />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white flex items-center gap-2">
                  DevFlow AI Intelligence
                  <span className="rounded-full bg-cyan-500/10 border border-cyan-500/30 px-2.5 py-0.5 text-xs font-semibold text-cyan-400">
                    Gemini 2.5 Flash
                  </span>
                </h1>
                <p className="text-xs text-slate-400 mt-0.5">
                  Autonomous developer tools for task generation, debugging, agile planning, and meeting synthesis.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-start p-4 rounded-xl border text-left transition ${
                isActive
                  ? "bg-slate-900 border-cyan-500/50 shadow-md shadow-cyan-500/5 ring-1 ring-cyan-500/30"
                  : "bg-slate-900/40 border-slate-800 text-slate-400 hover:bg-slate-900/80 hover:text-white"
              }`}
            >
              <div className={`p-2 rounded-lg mb-2 ${isActive ? "bg-cyan-500/15 text-cyan-400" : "bg-slate-800 text-slate-400"}`}>
                <Icon size={18} />
              </div>
              <span className={`text-sm font-semibold ${isActive ? "text-white" : "text-slate-300"}`}>
                {tab.label}
              </span>
              <span className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                {tab.desc}
              </span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: Task Generator */}
      {activeTab === "task-generator" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 space-y-4">
              <div className="flex items-center gap-2">
                <Sparkles size={16} className="text-cyan-400" />
                <h3 className="text-sm font-semibold text-white">Feature Description</h3>
              </div>
              <p className="text-xs text-slate-400">
                Enter a feature request, user story, or technical requirement. DevFlow AI will decompose it into structured developer tasks.
              </p>

              <textarea
                value={taskPrompt}
                onChange={(e) => setTaskPrompt(e.target.value)}
                placeholder="e.g., Implement secure user authentication with JWT, refresh token rotation, bcrypt password hashing, and forgot password email flow..."
                rows={5}
                className="w-full rounded-xl border border-slate-800 bg-slate-950 p-3.5 text-xs text-white placeholder:text-slate-500 focus:border-cyan-500 focus:outline-none transition leading-relaxed"
              />

              {/* Quick Presets */}
              <div>
                <span className="text-[11px] text-slate-500 font-medium block mb-2">Try quick presets:</span>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    "JWT Auth & Role-Based Access",
                    "Stripe Subscription Checkout",
                    "Real-time WebSocket Notifications",
                    "Docker & CI/CD Pipeline Setup",
                  ].map((preset) => (
                    <button
                      key={preset}
                      onClick={() => setTaskPrompt(preset)}
                      className="rounded-lg bg-slate-800/80 hover:bg-slate-700 px-2.5 py-1 text-[11px] text-slate-300 transition"
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={() => taskGenMutation.mutate({ prompt: taskPrompt })}
                disabled={!taskPrompt.trim() || taskGenMutation.isPending}
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-cyan-500 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/10 hover:bg-cyan-400 transition disabled:opacity-50 cursor-pointer"
              >
                {taskGenMutation.isPending ? (
                  <>
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-slate-950 border-t-transparent" />
                    <span>Analyzing & Decomposing...</span>
                  </>
                ) : (
                  <>
                    <Sparkles size={16} />
                    <span>Generate Implementation Tasks</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 min-h-[400px] flex flex-col justify-between">
              <div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-slate-800 gap-3">
                  <div>
                    <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                      Decomposed Tasks
                      {generatedTasks.length > 0 && (
                        <span className="rounded-full bg-cyan-500/20 px-2 py-0.5 text-xs text-cyan-400 font-medium">
                          {selectedTaskIndices.size} of {generatedTasks.length} selected
                        </span>
                      )}
                    </h3>
                  </div>

                  {generatedTasks.length > 0 && (
                    <div className="flex items-center gap-2">
                      <select
                        value={targetProjectId}
                        onChange={(e) => setTargetProjectId(e.target.value)}
                        className="rounded-lg border border-slate-800 bg-slate-950 px-2.5 py-1.5 text-xs text-white focus:border-cyan-500 focus:outline-none"
                      >
                        <option value="">Select Target Project...</option>
                        {projects.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.name}
                          </option>
                        ))}
                      </select>

                      <button
                        onClick={handleImport}
                        disabled={importTasksMutation.isPending || !targetProjectId || selectedTaskIndices.size === 0}
                        className="flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-slate-950 hover:bg-emerald-400 transition disabled:opacity-40"
                      >
                        <Plus size={14} />
                        Import to Kanban
                      </button>
                    </div>
                  )}
                </div>

                <div className="py-4 space-y-2.5 max-h-[480px] overflow-y-auto">
                  {generatedTasks.length === 0 ? (
                    <div className="py-16 text-center text-slate-500">
                      <ListTodo size={36} className="mx-auto mb-2 text-slate-600" />
                      <p className="text-sm">No tasks generated yet</p>
                      <p className="text-xs text-slate-500 mt-1">
                        Describe your feature on the left and click Generate to see actionable tasks here.
                      </p>
                    </div>
                  ) : (
                    generatedTasks.map((task, idx) => {
                      const isSelected = selectedTaskIndices.has(idx);
                      const priorityColor =
                        task.priority === "HIGH"
                          ? "text-red-400 bg-red-500/10 border-red-500/20"
                          : task.priority === "MEDIUM"
                          ? "text-amber-400 bg-amber-500/10 border-amber-500/20"
                          : "text-emerald-400 bg-emerald-500/10 border-emerald-500/20";

                      return (
                        <div
                          key={idx}
                          onClick={() => handleToggleTask(idx)}
                          className={`flex items-start gap-3 p-3.5 rounded-xl border transition cursor-pointer ${
                            isSelected
                              ? "bg-slate-900 border-cyan-500/30"
                              : "bg-slate-950/50 border-slate-800/80 opacity-60 hover:opacity-100"
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => handleToggleTask(idx)}
                            className="mt-1 accent-cyan-500 rounded cursor-pointer"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2">
                              <h4 className="text-xs font-semibold text-white truncate">
                                {task.title}
                              </h4>
                              <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-md border ${priorityColor}`}>
                                {task.priority}
                              </span>
                            </div>
                            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                              {task.description}
                            </p>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: Bug & Error Analyzer */}
      {activeTab === "bug-analyzer" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 space-y-4">
              <div className="flex items-center gap-2">
                <Bug size={16} className="text-red-400" />
                <h3 className="text-sm font-semibold text-white">Error or Stack Trace</h3>
              </div>
              <p className="text-xs text-slate-400">
                Paste your console error, stack trace, or problematic code snippet for instant AI root cause analysis and patch recommendations.
              </p>

              <div>
                <label className="text-xs text-slate-400 mb-1.5 block font-medium">Error Message / Stack Trace</label>
                <textarea
                  value={errorInput}
                  onChange={(e) => setErrorInput(e.target.value)}
                  placeholder="Paste error logs (e.g. Uncaught TypeError: Cannot read property 'map' of undefined at Component.render...)"
                  rows={4}
                  className="w-full rounded-xl border border-slate-800 bg-slate-950 p-3.5 font-mono text-xs text-red-300 placeholder:text-slate-600 focus:border-red-500/50 focus:outline-none transition leading-relaxed"
                />
              </div>

              <div>
                <label className="text-xs text-slate-400 mb-1.5 block font-medium">Code Snippet (Optional)</label>
                <textarea
                  value={codeSnippet}
                  onChange={(e) => setCodeSnippet(e.target.value)}
                  placeholder="Paste the relevant function or component code..."
                  rows={4}
                  className="w-full rounded-xl border border-slate-800 bg-slate-950 p-3.5 font-mono text-xs text-slate-300 placeholder:text-slate-600 focus:border-cyan-500 focus:outline-none transition leading-relaxed"
                />
              </div>

              {/* Sample bug presets */}
              <div className="flex flex-wrap gap-1.5">
                {[
                  "Prisma P2003 Foreign Key Violation",
                  "CORS 'Access-Control-Allow-Origin' Missing",
                  "Next.js Hydration Mismatch",
                ].map((sample) => (
                  <button
                    key={sample}
                    onClick={() => {
                      if (sample.includes("Prisma")) {
                        setErrorInput("PrismaClientKnownRequestError: Foreign key constraint failed on the field: `userId`");
                        setCodeSnippet("await prisma.project.create({ data: { name: 'Demo', ownerId: 'invalid-id' } });");
                      } else if (sample.includes("CORS")) {
                        setErrorInput("Access to XMLHttpRequest at 'http://localhost:5000/api/tasks' from origin 'http://localhost:3000' has been blocked by CORS policy");
                        setCodeSnippet("app.use(cors()); // Missing origins");
                      } else {
                        setErrorInput("Error: Text content does not match server-rendered HTML. Warning: Expected server HTML to contain a matching <div> in <div>.");
                      }
                    }}
                    className="rounded-lg bg-slate-800 px-2 py-1 text-[11px] text-slate-400 hover:text-white transition"
                  >
                    {sample}
                  </button>
                ))}
              </div>

              <button
                onClick={() => errorMutation.mutate({ error: errorInput, codeSnippet })}
                disabled={!errorInput.trim() || errorMutation.isPending}
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-red-500 py-3 text-sm font-semibold text-white shadow-lg shadow-red-500/10 hover:bg-red-400 transition disabled:opacity-50 cursor-pointer"
              >
                {errorMutation.isPending ? (
                  <>
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    <span>Analyzing Stack Trace...</span>
                  </>
                ) : (
                  <>
                    <Zap size={16} />
                    <span>Analyze & Fix Error</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 min-h-[440px] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-cyan-400" />
                    Diagnosis & Recommended Fix
                  </h3>
                  {errorAnalysis && (
                    <button
                      onClick={() => copyToClipboard(errorAnalysis)}
                      className="flex items-center gap-1 text-xs text-slate-400 hover:text-cyan-400 transition"
                    >
                      <Copy size={13} />
                      Copy Analysis
                    </button>
                  )}
                </div>

                <div className="py-4">
                  {!errorAnalysis ? (
                    <div className="py-20 text-center text-slate-500">
                      <Bug size={36} className="mx-auto mb-2 text-slate-600" />
                      <p className="text-sm">No error analyzed yet</p>
                      <p className="text-xs text-slate-500 mt-1">
                        Paste an error message on the left to receive root cause insights and a fix.
                      </p>
                    </div>
                  ) : (
                    <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 text-xs text-slate-200 whitespace-pre-wrap font-sans leading-relaxed">
                      {errorAnalysis}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: Meeting Summarizer */}
      {activeTab === "meeting-summarizer" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 space-y-4">
              <div className="flex items-center gap-2">
                <FileText size={16} className="text-cyan-400" />
                <h3 className="text-sm font-semibold text-white">Meeting Notes / Transcript</h3>
              </div>
              <p className="text-xs text-slate-400">
                Paste meeting notes, standup transcripts, or Slack discussion threads. DevFlow AI extracts decisions, action items, and assignees.
              </p>

              <textarea
                value={meetingNotes}
                onChange={(e) => setMeetingNotes(e.target.value)}
                placeholder="Paste meeting transcript or notes here..."
                rows={8}
                className="w-full rounded-xl border border-slate-800 bg-slate-950 p-3.5 text-xs text-white placeholder:text-slate-500 focus:border-cyan-500 focus:outline-none transition leading-relaxed"
              />

              <button
                onClick={() => {
                  setMeetingNotes(
                    `Sprint 14 Sync:
- Alex reported backend Docker image build is failing due to node version mismatch.
- Sarah finished the Jira Kanban board drag and drop and is waiting for API integration.
- John decided we will switch from polling to Socket.io for chat messages to reduce latency.
- Deadline for Sprint 14 is this Friday 5 PM.
- Alex will fix the Dockerfile by today 3 PM. Sarah will review PR #42.`
                  );
                }}
                className="text-xs text-cyan-400 hover:text-cyan-300 underline text-left block"
              >
                Insert sample sprint sync notes
              </button>

              <button
                onClick={() => summaryMutation.mutate({ notes: meetingNotes })}
                disabled={!meetingNotes.trim() || summaryMutation.isPending}
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-cyan-500 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/10 hover:bg-cyan-400 transition disabled:opacity-50 cursor-pointer"
              >
                {summaryMutation.isPending ? (
                  <>
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-slate-950 border-t-transparent" />
                    <span>Summarizing Discussion...</span>
                  </>
                ) : (
                  <>
                    <Sparkles size={16} />
                    <span>Generate Executive Summary</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 min-h-[440px] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-cyan-400" />
                    Synthesized Summary & Action Items
                  </h3>
                  {meetingSummary && (
                    <button
                      onClick={() => copyToClipboard(meetingSummary)}
                      className="flex items-center gap-1 text-xs text-slate-400 hover:text-cyan-400 transition"
                    >
                      <Copy size={13} />
                      Copy Summary
                    </button>
                  )}
                </div>

                <div className="py-4">
                  {!meetingSummary ? (
                    <div className="py-20 text-center text-slate-500">
                      <FileText size={36} className="mx-auto mb-2 text-slate-600" />
                      <p className="text-sm">No summary generated yet</p>
                      <p className="text-xs text-slate-500 mt-1">
                        Paste meeting notes on the left and click generate to synthesize key decisions and action items.
                      </p>
                    </div>
                  ) : (
                    <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 text-xs text-slate-200 whitespace-pre-wrap font-sans leading-relaxed">
                      {meetingSummary}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: Sprint Planner */}
      {activeTab === "sprint-planner" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 space-y-4">
              <div className="flex items-center gap-2">
                <CalendarDays size={16} className="text-cyan-400" />
                <h3 className="text-sm font-semibold text-white">Sprint Scope & Duration</h3>
              </div>
              <p className="text-xs text-slate-400">
                Plan your team's upcoming sprint roadmap with milestones, week-by-week deliverables, and risk mitigation strategies.
              </p>

              <div>
                <label className="text-xs text-slate-400 mb-1.5 block font-medium">Sprint Scope / Goals</label>
                <textarea
                  value={sprintProject}
                  onChange={(e) => setSprintProject(e.target.value)}
                  placeholder="e.g. Build MVP of DevFlow AI including Auth, Workspaces, Projects, Kanban Boards, Real-time Chat, and Docker deployment..."
                  rows={5}
                  className="w-full rounded-xl border border-slate-800 bg-slate-950 p-3.5 text-xs text-white placeholder:text-slate-500 focus:border-cyan-500 focus:outline-none transition leading-relaxed"
                />
              </div>

              <div>
                <label className="text-xs text-slate-400 mb-1.5 block font-medium">Sprint Duration</label>
                <select
                  value={sprintDuration}
                  onChange={(e) => setSprintDuration(e.target.value)}
                  className="w-full rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2.5 text-xs text-white focus:border-cyan-500 focus:outline-none"
                >
                  <option value="1 week">1 Week Sprint</option>
                  <option value="2 weeks">2 Weeks Sprint (Standard)</option>
                  <option value="3 weeks">3 Weeks Sprint</option>
                  <option value="1 month">1 Month Milestone</option>
                </select>
              </div>

              <button
                onClick={() => sprintMutation.mutate({ project: sprintProject, duration: sprintDuration })}
                disabled={!sprintProject.trim() || sprintMutation.isPending}
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-cyan-500 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/10 hover:bg-cyan-400 transition disabled:opacity-50 cursor-pointer"
              >
                {sprintMutation.isPending ? (
                  <>
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-slate-950 border-t-transparent" />
                    <span>Planning Sprint Roadmap...</span>
                  </>
                ) : (
                  <>
                    <Sparkles size={16} />
                    <span>Generate Sprint Plan</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 min-h-[440px] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-cyan-400" />
                    Agile Sprint Roadmap
                  </h3>
                  {sprintPlan && (
                    <button
                      onClick={() => copyToClipboard(sprintPlan)}
                      className="flex items-center gap-1 text-xs text-slate-400 hover:text-cyan-400 transition"
                    >
                      <Copy size={13} />
                      Copy Plan
                    </button>
                  )}
                </div>

                <div className="py-4">
                  {!sprintPlan ? (
                    <div className="py-20 text-center text-slate-500">
                      <CalendarDays size={36} className="mx-auto mb-2 text-slate-600" />
                      <p className="text-sm">No sprint plan generated yet</p>
                      <p className="text-xs text-slate-500 mt-1">
                        Specify sprint goals and duration on the left to generate an agile execution plan.
                      </p>
                    </div>
                  ) : (
                    <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 text-xs text-slate-200 whitespace-pre-wrap font-sans leading-relaxed">
                      {sprintPlan}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
