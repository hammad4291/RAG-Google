import React, { useState, useEffect, useRef } from "react";

const API_URL = "https://rag-google.vercel.app/chat";
const STORAGE_KEY = "google_archive_chats";
const THEME_KEY = "google_archive_theme";

const SAMPLE_DOCUMENT = {
  title: "google_company.txt",
  subtitle: "Reference document from the knowledge base.",
  sections: [
    {
      heading: "Company history",
      body: "Google began as a search research project by Larry Page and Sergey Brin at Stanford University. They founded Google in 1998. Their early search engine ranked pages in part by analyzing links between them.",
    },
    {
      heading: "Products & services",
      body: "Google Search is the company's original product. Other major products include YouTube, Android, Chrome, Google Maps, Gmail, Google Workspace, and Google Cloud.",
    },
    {
      heading: "Company structure",
      body: "Alphabet became Google's parent company in a 2015 restructuring. Google operates as a subsidiary of Alphabet, while Alphabet also houses other businesses outside of Google.",
    },
  ],
};

const SUGGESTED_QUESTIONS = [
  { title: "How did Google get started?", subtitle: "Company history", icon: "clock" },
  { title: "What are Google's core products?", subtitle: "Products & services", icon: "grid" },
  { title: "How are Google and Alphabet related?", subtitle: "Company structure", icon: "layers" },
  { title: "What is Google's mission?", subtitle: "Mission & impact", icon: "globe" },
];

function LogoIcon({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
      <path d="M12 4a8 8 0 0 1 8 8" strokeLinecap="round" />
    </svg>
  );
}

function SparkleIcon({ className = "w-4 h-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path
        d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChatBubbleIcon({ className = "w-4 h-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
      <path
        d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DocIcon({ className = "w-4 h-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" strokeLinejoin="round" />
      <path d="M14 2v6h6M8 13h8M8 17h5" strokeLinecap="round" />
    </svg>
  );
}

function BookIcon({ className = "w-4 h-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2zM22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" strokeLinejoin="round" />
    </svg>
  );
}

function TrashIcon({ className = "w-3.5 h-3.5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ArrowUpRightIcon({ className = "w-4 h-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M7 17L17 7M7 7h10v10" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SuggestionIcon({ type }) {
  if (type === "clock") {
    return (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (type === "grid") {
    return (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="4" y="4" width="6" height="6" rx="1" />
        <rect x="14" y="4" width="6" height="6" rx="1" />
        <rect x="4" y="14" width="6" height="6" rx="1" />
        <rect x="14" y="14" width="6" height="6" rx="1" />
      </svg>
    );
  }
  if (type === "layers") {
    return (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 3l9 5-9 5-9-5 9-5z" strokeLinejoin="round" />
        <path d="M3 13l9 5 9-5M3 17l9 5 9-5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
    </svg>
  );
}

function HeroIllustration() {
  return (
    <div className="relative flex items-center justify-center w-64 h-56 shrink-0 select-none">
      <svg viewBox="0 0 280 240" className="w-full h-full">
        <circle cx="140" cy="120" r="82" className="fill-[#f5e7df] dark:fill-[#2b1f1a]" />
        <line x1="140" y1="20" x2="140" y2="220" strokeDasharray="3 4" className="stroke-[#e2c6b8] dark:stroke-[#543a30]" strokeWidth="1" />
        <line x1="30" y1="120" x2="250" y2="120" strokeDasharray="3 4" className="stroke-[#e2c6b8] dark:stroke-[#543a30]" strokeWidth="1" />
        <ellipse cx="140" cy="120" rx="105" ry="40" transform="rotate(-12 140 120)" fill="none" className="stroke-[#d8a795] dark:stroke-[#7a5244]" strokeWidth="1" />
        <ellipse cx="140" cy="120" rx="96" ry="44" transform="rotate(24 140 120)" fill="none" strokeDasharray="3 3" className="stroke-[#e2b9a9] dark:stroke-[#634237]" strokeWidth="1" />
        <circle cx="62" cy="148" r="5" fill="none" className="stroke-[#a93f22] dark:stroke-[#f39e85]" strokeWidth="1.4" />
        <circle cx="218" cy="74" r="4" fill="none" className="stroke-[#a93f22] dark:stroke-[#f39e85]" strokeWidth="1.4" />
        <circle cx="214" cy="156" r="3" fill="none" className="stroke-[#a93f22] dark:stroke-[#f39e85]" strokeWidth="1.4" />
        <g transform="rotate(8 140 120)">
          <rect x="105" y="60" width="78" height="112" rx="4" className="fill-[#f7eae3] stroke-[#a93f22] dark:fill-[#241a16] dark:stroke-[#f39e85]" strokeWidth="1.2" />
        </g>
        <g transform="rotate(-10 140 120)">
          <path d="M100 62 h56 l20 20 v86 a3 3 0 0 1 -3 3 h-73 a3 3 0 0 1 -3 -3 v-103 a3 3 0 0 1 3 -3 z" className="fill-[#fffaf7] stroke-[#a93f22] dark:fill-[#1c1512] dark:stroke-[#f39e85]" strokeWidth="1.4" />
          <path d="M156 62 v20 h20" fill="none" className="stroke-[#a93f22] dark:stroke-[#f39e85]" strokeWidth="1.4" />
          <rect x="112" y="78" width="12" height="12" fill="none" className="stroke-[#a93f22] dark:stroke-[#f39e85]" strokeWidth="1.2" />
          <path d="M118 81v6M115 84h6" className="stroke-[#a93f22] dark:stroke-[#f39e85]" strokeWidth="1.2" />
          <line x1="130" y1="81" x2="148" y2="81" className="stroke-[#a93f22] dark:stroke-[#f39e85]" strokeWidth="1.2" />
          <line x1="130" y1="87" x2="142" y2="87" className="stroke-[#a93f22] dark:stroke-[#f39e85]" strokeWidth="1.2" />
          <line x1="112" y1="106" x2="160" y2="106" className="stroke-[#b8674f] dark:stroke-[#c78571]" strokeWidth="1.2" />
          <line x1="112" y1="118" x2="160" y2="118" className="stroke-[#b8674f] dark:stroke-[#c78571]" strokeWidth="1.2" />
          <line x1="112" y1="130" x2="152" y2="130" className="stroke-[#b8674f] dark:stroke-[#c78571]" strokeWidth="1.2" />
          <line x1="112" y1="142" x2="156" y2="142" className="stroke-[#b8674f] dark:stroke-[#c78571]" strokeWidth="1.2" />
        </g>
        <path d="M74 84 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2 z" className="fill-[#a93f22] dark:fill-[#f39e85]" />
        <path d="M210 112 l2.5 6 l6 2.5 l-6 2.5 l-2.5 6 l-2.5 -6 l-6 -2.5 l6 -2.5 z" className="fill-[#a93f22] dark:fill-[#f39e85]" />
      </svg>
    </div>
  );
}

function loadChatsFromStorage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    try {
      return localStorage.getItem(THEME_KEY) === "dark";
    } catch {
      return false;
    }
  });

  const [chats, setChats] = useState(loadChatsFromStorage);
  const [activeChatId, setActiveChatId] = useState(null);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [showDocModal, setShowDocModal] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
      localStorage.setItem(THEME_KEY, "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem(THEME_KEY, "light");
    }
  }, [darkMode]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(chats));
    } catch (err) {
      console.error("Failed to save chats to localStorage:", err);
    }
  }, [chats]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chats, activeChatId, loading]);

  const activeChat = chats.find((c) => c.id === activeChatId) || null;

  function handleDeleteChat(e, chatId) {
    e.stopPropagation();
    setChats((prev) => prev.filter((c) => c.id !== chatId));
    if (activeChatId === chatId) setActiveChatId(null);
  }

  async function handleSend(questionText) {
    const question = (questionText ?? input).trim();
    if (!question || loading) return;

    setInput("");
    setLoading(true);

    let targetChatId = activeChatId;
    if (!targetChatId) {
      targetChatId = Date.now().toString();
      const shortTitle = question.length > 26 ? question.slice(0, 26) + "..." : question;
      const newChat = {
        id: targetChatId,
        title: shortTitle,
        messages: [{ role: "user", text: question }],
      };
      setChats((prev) => [newChat, ...prev]);
      setActiveChatId(targetChatId);
    } else {
      setChats((prev) =>
        prev.map((c) =>
          c.id === targetChatId
            ? { ...c, messages: [...c.messages, { role: "user", text: question }] }
            : c
        )
      );
    }

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
      });

      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();

      setChats((prev) =>
        prev.map((c) =>
          c.id === targetChatId
            ? {
                ...c,
                messages: [
                  ...c.messages,
                  {
                    role: "assistant",
                    text: data.answer || "No answer returned.",
                    source: "google_company.txt",
                  },
                ],
              }
            : c
        )
      );
    } catch (err) {
      setChats((prev) =>
        prev.map((c) =>
          c.id === targetChatId
            ? {
                ...c,
                messages: [
                  ...c.messages,
                  {
                    role: "assistant",
                    text: `Could not reach the backend (${err.message}). Please check CORS or try again.`,
                    source: "google_company.txt",
                  },
                ],
              }
            : c
        )
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex bg-[#fdf9f4] text-[#1c1613] dark:bg-[#14100e] dark:text-[#f6efe8] transition-colors duration-200">
      <aside className="w-72 shrink-0 hidden md:flex flex-col justify-between border-r border-[#ece2d8] dark:border-[#2a211d] bg-[#f7f2ea] dark:bg-[#181310] p-5">
        <div className="flex flex-col min-h-0 flex-1">
          <div className="flex items-center gap-3 mb-7">
            <div className="w-11 h-11 rounded-2xl bg-[#a93f22] dark:bg-[#f4a28a] text-white dark:text-[#1c1613] flex items-center justify-center shadow-sm">
              <LogoIcon className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-serif text-xl font-semibold leading-tight">Google Archive</h1>
              <p className="text-xs text-[#6f6258] dark:text-[#a89a8f]">Knowledge assistant</p>
            </div>
          </div>

          <button
            onClick={() => setActiveChatId(null)}
            className="w-full py-3 px-4 rounded-xl bg-[#a93f22] hover:bg-[#93351b] dark:bg-[#f4a28a] dark:hover:bg-[#f09277] text-white dark:text-[#1c1613] font-medium text-sm flex items-center gap-2.5 transition cursor-pointer mb-8"
          >
            <span className="text-lg leading-none">+</span>
            New conversation
          </button>

          <div className="flex-1 overflow-y-auto min-h-0">
            <p className="text-[11px] font-semibold tracking-widest uppercase text-[#7c6f65] dark:text-[#8f8075] mb-3 px-2">
              Recent chats
            </p>
            {chats.length === 0 ? (
              <p className="px-2 text-xs text-[#8c7e73] dark:text-[#7f7167]">
                No conversations yet. Ask a question to start.
              </p>
            ) : (
              <div className="space-y-1.5">
                {chats.map((chat) => {
                  const isActive = chat.id === activeChatId;
                  return (
                    <div
                      key={chat.id}
                      onClick={() => setActiveChatId(chat.id)}
                      className={`group w-full text-left px-3 py-2.5 rounded-xl text-sm flex items-center justify-between gap-2 transition cursor-pointer border ${
                        isActive
                          ? "bg-[#f6eae3] border-[#a93f22] text-[#a93f22] dark:bg-[#2a1d18] dark:border-[#f4a28a]/50 dark:text-[#f4a28a] font-medium"
                          : "border-transparent text-[#52463d] dark:text-[#cfc2b7] hover:bg-[#efe6dc] dark:hover:bg-[#221a16]"
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <ChatBubbleIcon className="w-4 h-4 shrink-0" />
                        <span className="truncate">{chat.title}</span>
                      </div>
                      <button
                        onClick={(e) => handleDeleteChat(e, chat.id)}
                        title="Delete chat"
                        className="opacity-0 group-hover:opacity-100 p-1 rounded-md hover:bg-[#e5d4ca] dark:hover:bg-[#3a2a24] transition cursor-pointer shrink-0"
                      >
                        <TrashIcon />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        <div className="pt-4 mt-4 border-t border-[#ece2d8] dark:border-[#2a211d]">
          <div className="rounded-2xl bg-[#fffcf8] dark:bg-[#1f1916] border border-[#e9dfd4] dark:border-[#2f2520] p-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-xl bg-[#f5e4db] dark:bg-[#2e201b] text-[#a93f22] dark:text-[#f4a28a] flex items-center justify-center">
                <BookIcon className="w-4 h-4" />
              </div>
              <div>
                <p className="text-sm font-semibold">Knowledge base</p>
                <p className="text-xs text-[#7a6d63] dark:text-[#9c8d82]">1 document</p>
              </div>
            </div>
            <button
              onClick={() => setShowDocModal(true)}
              className="w-full flex items-center justify-between text-sm font-medium text-[#a93f22] dark:text-[#f4a28a] hover:opacity-80 cursor-pointer"
            >
              <span>View document</span>
              <ArrowUpRightIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 px-6 md:px-10 border-b border-[#ece2d8] dark:border-[#2a211d] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg border border-[#e4d7ca] dark:border-[#342923] flex items-center justify-center text-[#a93f22] dark:text-[#f4a28a]">
              <ChatBubbleIcon className="w-4 h-4" />
            </div>
            <span className="font-semibold text-sm">Archive chat</span>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-3 py-1 rounded-full border border-[#e5d9cc] dark:border-[#332822] bg-[#f8f2ea] dark:bg-[#1f1916] text-xs font-medium text-[#5e5148] dark:text-[#c7b9ae]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#a93f22] dark:bg-[#f4a28a]" />
              Live RAG API
            </div>
            <button
              onClick={() => setDarkMode((d) => !d)}
              title="Toggle theme"
              className="w-9 h-9 rounded-xl border border-[#e5d9cc] dark:border-[#332822] bg-[#fffcf8] dark:bg-[#1f1916] flex items-center justify-center text-[#5e5148] dark:text-[#f4a28a] hover:border-[#a93f22] dark:hover:border-[#f4a28a] transition cursor-pointer"
            >
              {darkMode ? (
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" strokeLinejoin="round" />
                </svg>
              ) : (
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" strokeLinecap="round" />
                </svg>
              )}
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto px-6 md:px-14 py-8 flex flex-col">
          <div className="max-w-4xl w-full mx-auto flex-1 flex flex-col">
            {!activeChat ? (
              <div className="flex-1 flex flex-col justify-center">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 mb-10">
                  <div className="max-w-md">
                    <div className="flex items-center gap-2 text-[#a93f22] dark:text-[#f4a28a] text-xs font-semibold tracking-widest uppercase mb-4">
                      <SparkleIcon className="w-3.5 h-3.5" />
                      The Google Knowledge Base
                    </div>
                    <h2 className="font-serif text-5xl md:text-6xl leading-[1.08] tracking-tight mb-5">
                      Get to know{" "}
                      <span className="italic text-[#a93f22] dark:text-[#f4a28a]">Google.</span>
                    </h2>
                    <p className="text-[#5e5148] dark:text-[#b8aaa0] leading-relaxed">
                      Explore Google's history, products, and mission. Ask a question and get
                      answers grounded in the source material.
                    </p>
                  </div>
                  <HeroIllustration />
                </div>

                <button
                  onClick={() => setShowDocModal(true)}
                  className="w-full mb-8 p-4 rounded-2xl border border-[#e7ddd2] dark:border-[#2e241f] bg-[#f8f3ec] dark:bg-[#1d1714] flex items-center justify-between hover:border-[#a93f22]/50 dark:hover:border-[#f4a28a]/50 transition cursor-pointer text-left"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#f4e2d8] dark:bg-[#2c1f1a] text-[#a93f22] dark:text-[#f4a28a] flex items-center justify-center">
                      <DocIcon className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold">{SAMPLE_DOCUMENT.title}</p>
                      <p className="text-xs text-[#73665c] dark:text-[#9c8d82]">Source document</p>
                    </div>
                  </div>
                  <span className="text-sm font-medium text-[#a93f22] dark:text-[#f4a28a] flex items-center gap-1.5">
                    View source <ArrowUpRightIcon className="w-4 h-4" />
                  </span>
                </button>

                <div className="mb-8">
                  <div className="flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-[#5e5148] dark:text-[#b8aaa0] mb-3.5">
                    <SparkleIcon className="w-3.5 h-3.5 text-[#a93f22] dark:text-[#f4a28a]" />
                    Suggested questions
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3.5">
                    {SUGGESTED_QUESTIONS.map((q) => (
                      <button
                        key={q.title}
                        onClick={() => handleSend(q.title)}
                        className="group p-4 rounded-2xl border border-[#e7ddd2] dark:border-[#2e241f] bg-[#fffcf8] dark:bg-[#1b1512] hover:border-[#a93f22] dark:hover:border-[#f4a28a] flex items-center justify-between text-left transition cursor-pointer"
                      >
                        <div className="flex items-center gap-3.5">
                          <div className="w-10 h-10 rounded-xl bg-[#f4e2d8] dark:bg-[#2c1f1a] text-[#a93f22] dark:text-[#f4a28a] flex items-center justify-center shrink-0">
                            <SuggestionIcon type={q.icon} />
                          </div>
                          <div>
                            <p className="text-sm font-semibold leading-snug">{q.title}</p>
                            <p className="text-xs text-[#73665c] dark:text-[#9c8d82] mt-0.5">{q.subtitle}</p>
                          </div>
                        </div>
                        <ArrowUpRightIcon className="w-4 h-4 text-[#a4968b] group-hover:text-[#a93f22] dark:group-hover:text-[#f4a28a] shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex-1 flex flex-col">
                <h2 className="font-serif text-4xl mb-8">Archive conversation</h2>

                <div className="space-y-6 pb-8">
                  {activeChat.messages.map((msg, idx) =>
                    msg.role === "user" ? (
                      <div key={idx} className="flex justify-end">
                        <div className="max-w-lg px-5 py-3.5 rounded-2xl rounded-br-sm bg-[#f3e4dc] dark:bg-[#2f211c] text-sm font-medium text-[#1c1613] dark:text-[#f8f0e8]">
                          {msg.text}
                        </div>
                      </div>
                    ) : (
                      <div key={idx} className="flex items-start gap-3.5">
                        <div className="w-9 h-9 rounded-xl bg-[#a93f22] dark:bg-[#f4a28a] text-white dark:text-[#1c1613] flex items-center justify-center shrink-0 mt-1">
                          <LogoIcon className="w-5 h-5" />
                        </div>
                        <div className="flex-1 rounded-2xl border border-[#e7ddd2] dark:border-[#2e241f] bg-[#fffcf8] dark:bg-[#1b1512] p-5">
                          <p className="text-sm font-semibold mb-2">Google Archive</p>
                          <p className="text-sm leading-relaxed text-[#4f433b] dark:text-[#cfc2b7] whitespace-pre-wrap">
                            {msg.text}
                          </p>
                          {msg.source && (
                            <button
                              onClick={() => setShowDocModal(true)}
                              className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#a93f22] dark:text-[#f4a28a] hover:underline cursor-pointer"
                            >
                              <DocIcon className="w-3.5 h-3.5" />
                              {msg.source}
                            </button>
                          )}
                        </div>
                      </div>
                    )
                  )}

                  {loading && (
                    <div className="flex items-start gap-3.5">
                      <div className="w-9 h-9 rounded-xl bg-[#a93f22] dark:bg-[#f4a28a] text-white dark:text-[#1c1613] flex items-center justify-center shrink-0">
                        <LogoIcon className="w-5 h-5 animate-pulse" />
                      </div>
                      <div className="rounded-2xl border border-[#e7ddd2] dark:border-[#2e241f] bg-[#fffcf8] dark:bg-[#1b1512] px-5 py-4 text-sm text-[#7a6d63] dark:text-[#9c8d82]">
                        Searching the archive...
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>
              </div>
            )}
          </div>
        </main>

        <footer className="px-6 md:px-14 pb-5 pt-2">
          <div className="max-w-4xl mx-auto">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex items-center gap-3 px-4 py-2.5 rounded-2xl border border-[#e5d9cc] dark:border-[#332822] bg-[#fffcf8] dark:bg-[#1b1512] focus-within:border-[#a93f22] dark:focus-within:border-[#f4a28a] transition"
            >
              <SparkleIcon className="w-4 h-4 text-[#a93f22] dark:text-[#f4a28a] shrink-0" />
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask anything about Google..."
                className="flex-1 bg-transparent outline-none text-sm placeholder:text-[#8c7e73] dark:placeholder:text-[#7f7167]"
              />
              <button
                type="submit"
                disabled={!input.trim() || loading}
                className="w-9 h-9 rounded-xl bg-[#f3e4dc] dark:bg-[#2d201b] text-[#a93f22] dark:text-[#f4a28a] hover:bg-[#a93f22] hover:text-white dark:hover:bg-[#f4a28a] dark:hover:text-[#1c1613] disabled:opacity-40 flex items-center justify-center transition cursor-pointer shrink-0"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 19V5M5 12l7-7 7 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </form>
            <p className="text-center text-xs text-[#7c6f65] dark:text-[#8c7d72] mt-2.5">
              Answers are grounded in your FastAPI RAG backend. Chats are saved in local storage.
            </p>
          </div>
        </footer>
      </div>

      {showDocModal && (
        <div
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px] flex items-center justify-center p-4"
          onClick={() => setShowDocModal(false)}
        >
          <div
            className="w-full max-w-xl rounded-2xl border border-[#e7ddd2] dark:border-[#342923] bg-[#fffcf8] dark:bg-[#1a1411] p-6 shadow-2xl max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-2">
              <h3 className="font-serif text-2xl font-semibold">{SAMPLE_DOCUMENT.title}</h3>
              <button
                onClick={() => setShowDocModal(false)}
                className="w-9 h-9 rounded-xl border border-[#a93f22] dark:border-[#f4a28a] text-[#a93f22] dark:text-[#f4a28a] flex items-center justify-center hover:bg-[#f6eae3] dark:hover:bg-[#2a1d18] transition cursor-pointer shrink-0"
              >
                ✕
              </button>
            </div>
            <p className="text-xs text-[#6f6258] dark:text-[#9c8d82] mb-5">{SAMPLE_DOCUMENT.subtitle}</p>

            <div className="rounded-xl bg-[#f7efe9] dark:bg-[#241b17] p-5 space-y-5">
              {SAMPLE_DOCUMENT.sections.map((sec) => (
                <div key={sec.heading}>
                  <h4 className="text-sm font-semibold mb-1.5">{sec.heading}</h4>
                  <p className="text-sm leading-relaxed text-[#5c5047] dark:text-[#cfc2b7]">{sec.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}