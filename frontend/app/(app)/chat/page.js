"use client";

import { useState, useEffect, useRef } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/context/AuthContext";
import { getWorkspaces, getWorkspaceMembers } from "@/services/workspaceService";
import { getMessagesByWorkspace, sendMessage } from "@/services/messageService";
import { getSocket } from "@/services/socket";
import {
  Send,
  Hash,
  Users,
  MessageSquare,
  Sparkles,
  ChevronRight,
  Smile,
  Paperclip,
  PanelRightOpen,
  PanelRightClose,
} from "lucide-react";
import toast from "react-hot-toast";

export default function ChatPage() {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const [selectedWorkspaceId, setSelectedWorkspaceId] = useState(null);
  const [inputText, setInputText] = useState("");
  const [typingUsers, setTypingUsers] = useState({});
  const [showMemberSidebar, setShowMemberSidebar] = useState(false);

  const messagesEndRef = useRef(null);
  const typingTimeoutRef = useRef(null);

  // Fetch all workspaces
  const { data: workspaces = [], isLoading: loadingWorkspaces } = useQuery({
    queryKey: ["workspaces"],
    queryFn: getWorkspaces,
    enabled: !!user?.id,
  });

  // Automatically select first workspace
  useEffect(() => {
    if (workspaces.length > 0 && !selectedWorkspaceId) {
      setSelectedWorkspaceId(workspaces[0].id);
    }
  }, [workspaces, selectedWorkspaceId]);

  const activeWorkspace = workspaces.find((w) => w.id === selectedWorkspaceId);

  // Fetch messages for active workspace
  const {
    data: messages = [],
    isLoading: loadingMessages,
  } = useQuery({
    queryKey: ["messages", selectedWorkspaceId],
    queryFn: () => getMessagesByWorkspace(selectedWorkspaceId),
    enabled: !!selectedWorkspaceId,
  });

  // Fetch members for active workspace
  const { data: members = [] } = useQuery({
    queryKey: ["workspaceMembers", selectedWorkspaceId],
    queryFn: () => getWorkspaceMembers(selectedWorkspaceId),
    enabled: !!selectedWorkspaceId && showMemberSidebar,
  });

  // Scroll to bottom smoothly
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, typingUsers]);

  // Socket setup for current workspace
  useEffect(() => {
    if (!selectedWorkspaceId) return;
    const socket = getSocket();
    if (!socket) return;

    socket.emit("joinWorkspace", selectedWorkspaceId);

    const handleNewMessage = (newMessage) => {
      if (newMessage.workspaceId === selectedWorkspaceId) {
        queryClient.setQueryData(["messages", selectedWorkspaceId], (old = []) => {
          if (old.some((m) => m.id === newMessage.id)) return old;
          return [...old, newMessage];
        });
        scrollToBottom();
      }
    };

    const handleUserTyping = ({ userName, socketId }) => {
      if (userName && (!user?.name || userName !== user.name)) {
        setTypingUsers((prev) => ({ ...prev, [socketId]: userName }));
      }
    };

    const handleUserStopTyping = ({ socketId }) => {
      setTypingUsers((prev) => {
        const next = { ...prev };
        delete next[socketId];
        return next;
      });
    };

    socket.on("newMessage", handleNewMessage);
    socket.on("userTyping", handleUserTyping);
    socket.on("userStopTyping", handleUserStopTyping);

    return () => {
      socket.emit("leaveWorkspace", selectedWorkspaceId);
      socket.off("newMessage", handleNewMessage);
      socket.off("userTyping", handleUserTyping);
      socket.off("userStopTyping", handleUserStopTyping);
      setTypingUsers({});
    };
  }, [selectedWorkspaceId, user?.name, queryClient]);

  // Send message mutation
  const sendMutation = useMutation({
    mutationFn: sendMessage,
    onSuccess: (newMsg) => {
      // Optimistic or fast update
      queryClient.setQueryData(["messages", selectedWorkspaceId], (old = []) => {
        if (old.some((m) => m.id === newMsg.id)) return old;
        return [...old, newMsg];
      });
      setInputText("");
      scrollToBottom();
    },
    onError: () => {
      toast.error("Failed to send message");
    },
  });

  const handleSend = (e) => {
    e?.preventDefault();
    if (!inputText.trim() || !selectedWorkspaceId || sendMutation.isPending) return;

    const socket = getSocket();
    if (socket) {
      socket.emit("stopTyping", { workspaceId: selectedWorkspaceId });
    }

    sendMutation.mutate({
      workspaceId: selectedWorkspaceId,
      content: inputText.trim(),
    });
  };

  const handleInputChange = (e) => {
    setInputText(e.target.value);

    const socket = getSocket();
    if (!socket || !selectedWorkspaceId) return;

    socket.emit("typing", {
      workspaceId: selectedWorkspaceId,
      userName: user?.name || "A team member",
    });

    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    typingTimeoutRef.current = setTimeout(() => {
      socket.emit("stopTyping", { workspaceId: selectedWorkspaceId });
    }, 2000);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const typingNames = Object.values(typingUsers);

  return (
    <div className="flex h-[calc(100vh-8.5rem)] overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 shadow-2xl">
      {/* Workspace Channel List Sidebar */}
      <div className="w-64 shrink-0 border-r border-slate-800 bg-slate-900/50 flex flex-col">
        <div className="p-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MessageSquare size={18} className="text-cyan-400" />
            <span className="font-semibold text-white text-sm">Channels</span>
          </div>
          <span className="text-xs text-slate-500 font-medium">
            {workspaces.length}
          </span>
        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-1">
          {loadingWorkspaces ? (
            <div className="py-6 text-center text-xs text-slate-500">
              Loading workspaces...
            </div>
          ) : workspaces.length === 0 ? (
            <div className="py-6 text-center text-xs text-slate-500">
              No workspaces yet.
            </div>
          ) : (
            workspaces.map((workspace) => {
              const isSelected = workspace.id === selectedWorkspaceId;
              return (
                <button
                  key={workspace.id}
                  onClick={() => setSelectedWorkspaceId(workspace.id)}
                  className={`w-full flex items-center justify-between rounded-xl px-3 py-2.5 text-xs font-medium transition text-left ${
                    isSelected
                      ? "bg-cyan-500/15 text-cyan-400 border border-cyan-500/30"
                      : "text-slate-400 hover:bg-slate-800/80 hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-2.5 truncate">
                    <Hash size={16} className={isSelected ? "text-cyan-400" : "text-slate-500"} />
                    <span className="truncate">{workspace.name}</span>
                  </div>
                  {isSelected && <ChevronRight size={14} className="text-cyan-400 shrink-0" />}
                </button>
              );
            })
          )}
        </div>

        <div className="p-3 border-t border-slate-800/80 bg-slate-950/40 text-[11px] text-slate-500 flex items-center gap-2">
          <Sparkles size={13} className="text-cyan-400" />
          <span>DevFlow Real-Time Mesh</span>
        </div>
      </div>

      {/* Main Chat Workspace */}
      <div className="flex-1 flex flex-col min-w-0 bg-slate-950">
        {/* Chat Header */}
        <div className="h-16 border-b border-slate-800 px-6 flex items-center justify-between bg-slate-900/40">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              <Hash size={18} />
            </div>
            <div className="min-w-0">
              <h2 className="font-semibold text-white text-sm truncate">
                {activeWorkspace ? activeWorkspace.name : "Select a Workspace"}
              </h2>
              <p className="text-xs text-slate-400 truncate">
                {activeWorkspace?.description || "Workspace general channel"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowMemberSidebar(!showMemberSidebar)}
              className={`flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                showMemberSidebar
                  ? "border-cyan-500/30 bg-cyan-500/10 text-cyan-400"
                  : "border-slate-800 bg-slate-900 text-slate-400 hover:text-white hover:border-slate-700"
              }`}
            >
              <Users size={14} />
              <span>Members</span>
              {showMemberSidebar ? <PanelRightClose size={14} /> : <PanelRightOpen size={14} />}
            </button>
          </div>
        </div>

        {/* Chat Messages Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {!selectedWorkspaceId ? (
            <div className="h-full flex flex-col items-center justify-center text-center text-slate-500">
              <MessageSquare size={36} className="mb-2 text-slate-600" />
              <p className="text-sm">Select a channel to begin messaging</p>
            </div>
          ) : loadingMessages ? (
            <div className="h-full flex flex-col items-center justify-center text-center text-slate-500">
              <div className="h-6 w-6 animate-spin rounded-full border-2 border-cyan-400 border-t-transparent mb-2" />
              <p className="text-xs">Loading conversation...</p>
            </div>
          ) : messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center text-slate-500">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900 border border-slate-800 text-cyan-400 mb-3">
                <Hash size={24} />
              </div>
              <h3 className="text-base font-semibold text-white">Welcome to #{activeWorkspace?.name}!</h3>
              <p className="mt-1 text-xs text-slate-400 max-w-sm">
                This is the start of the #{activeWorkspace?.name} workspace channel. Send a message to start collaborating with your team.
              </p>
            </div>
          ) : (
            messages.map((msg) => {
              const isCurrentUser = msg.senderId === user?.id || msg.sender?.id === user?.id;

              return (
                <div
                  key={msg.id}
                  className={`flex items-start gap-3 ${
                    isCurrentUser ? "flex-row-reverse" : "flex-row"
                  }`}
                >
                  <div
                    className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold shrink-0 ${
                      isCurrentUser
                        ? "bg-cyan-500 text-slate-950 shadow-sm"
                        : "bg-slate-800 text-cyan-400 border border-slate-700"
                    }`}
                  >
                    {(msg.sender?.name || user?.name || "U").charAt(0).toUpperCase()}
                  </div>

                  <div
                    className={`max-w-md rounded-2xl p-3.5 text-sm shadow-sm ${
                      isCurrentUser
                        ? "bg-cyan-500/15 border border-cyan-500/30 text-slate-100 rounded-tr-none"
                        : "bg-slate-900 border border-slate-800 text-slate-200 rounded-tl-none"
                    }`}
                  >
                    <div
                      className={`flex items-center gap-2 mb-1 text-[11px] ${
                        isCurrentUser ? "justify-end text-cyan-400/80" : "text-slate-400"
                      }`}
                    >
                      <span className="font-semibold">{isCurrentUser ? "You" : msg.sender?.name || "Team Member"}</span>
                      <span>&bull;</span>
                      <span className="text-[10px]">
                        {new Date(msg.createdAt).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                    </div>

                    <p className="whitespace-pre-wrap break-words leading-relaxed text-xs sm:text-sm">
                      {msg.content}
                    </p>
                  </div>
                </div>
              );
            })
          )}

          {/* Typing Indicator */}
          {typingNames.length > 0 && (
            <div className="flex items-center gap-2 text-xs text-slate-400 italic py-1">
              <span className="inline-flex gap-1">
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-cyan-400" style={{ animationDelay: "0ms" }} />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-cyan-400" style={{ animationDelay: "150ms" }} />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-cyan-400" style={{ animationDelay: "300ms" }} />
              </span>
              <span>
                {typingNames.join(", ")} {typingNames.length === 1 ? "is" : "are"} typing...
              </span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Message Input Box */}
        <div className="p-4 border-t border-slate-800 bg-slate-900/30">
          <form onSubmit={handleSend} className="relative flex items-center gap-2">
            <div className="relative flex-1">
              <input
                type="text"
                value={inputText}
                onChange={handleInputChange}
                onKeyDown={handleKeyDown}
                disabled={!selectedWorkspaceId || sendMutation.isPending}
                placeholder={
                  activeWorkspace
                    ? `Message #${activeWorkspace.name}... (Press Enter to send)`
                    : "Select a channel first"
                }
                className="w-full rounded-xl border border-slate-800 bg-slate-900 py-3 pl-4 pr-10 text-sm text-white placeholder:text-slate-500 focus:border-cyan-500 focus:outline-none transition disabled:opacity-50"
              />
            </div>

            <button
              type="submit"
              disabled={!inputText.trim() || !selectedWorkspaceId || sendMutation.isPending}
              className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-500 font-medium text-slate-950 shadow-md transition hover:bg-cyan-400 disabled:opacity-40 disabled:hover:bg-cyan-500 shrink-0 cursor-pointer"
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      </div>

      {/* Workspace Members Drawer */}
      {showMemberSidebar && (
        <div className="w-64 shrink-0 border-l border-slate-800 bg-slate-900/60 p-4 flex flex-col">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <Users size={16} className="text-cyan-400" />
              <h3 className="text-xs font-semibold text-white">Channel Members</h3>
            </div>
            <span className="text-[11px] text-slate-500">{members.length}</span>
          </div>

          <div className="flex-1 overflow-y-auto py-3 space-y-2">
            {members.length === 0 ? (
              <p className="text-xs text-slate-500 text-center py-4">No other members</p>
            ) : (
              members.map((member) => (
                <div
                  key={member.id}
                  className="flex items-center gap-2.5 rounded-lg p-2 hover:bg-slate-800/50 transition"
                >
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-800 text-xs font-bold text-cyan-400 border border-slate-700 shrink-0">
                    {(member.user?.name || "U").charAt(0).toUpperCase()}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium text-white truncate">
                      {member.user?.name || "User"}
                    </p>
                    <p className="text-[10px] text-slate-500 truncate">
                      {member.user?.email}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
