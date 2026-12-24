
"use client";

import { useEffect, useRef, useState } from "react";

export default function Home() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<
    { role: string; text: string }[]
  >([]);
  const [cameraOn, setCameraOn] = useState(false);
  const [cameraError, setCameraError] = useState("");
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    let stream: MediaStream | null = null;
    let cancelled = false;

    async function startCamera() {
      if (!cameraOn) return;

      try {
        setCameraError("");

        stream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: false,
        });

        if (cancelled) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch {
        setCameraError(
          "Camera access denied or unavailable."
        );
        setCameraOn(false);
      }
    }

    startCamera();

    return () => {
      cancelled = true;
      stream?.getTracks().forEach((track) => track.stop());
    };
  }, [cameraOn]);

 
async function sendMessage() {
  const userText = message.trim();
  if (!userText) return;

  const updatedMessages = [
    ...messages,
    { role: "user", text: userText },
  ];

  setMessages(updatedMessages);
  setMessage("");

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messages: updatedMessages,
      }),
    });

    if (!response.ok) {
      throw new Error("AI connection failed");
    }

    const aiReply = await response.text();

    setMessages((previous) => [
      ...previous,
      { role: "assistant", text: aiReply },
    ]);
  } catch (error) {
    console.error(error);

    setMessages((previous) => [
      ...previous,
      {
        role: "assistant",
        text: "Sorry! AI connection failed. Please check your API setup.",
      },
    ]);
  }
}


  return (
    <main className="min-h-screen bg-[#050914] text-white flex">
      {/* Sidebar */}
      <aside className="hidden md:flex w-64 shrink-0 border-r border-blue-400/10 bg-[#080e1c] p-5 flex-col">
        <h1 className="text-2xl font-bold tracking-wider">
          IHSAИ <span className="text-cyan-400">AI</span>
        </h1>

        <p className="text-[10px] tracking-[3px] text-gray-500 mt-2">
          YOUR PERSONAL AI
        </p>

        <button
          onClick={() => setMessages([])}
          className="mt-9 rounded-xl bg-blue-600 hover:bg-blue-500 p-3 text-sm transition"
        >
          + New Chat
        </button>

        <p className="text-xs text-gray-500 mt-9 mb-3">
          AI FEATURES
        </p>

        {[
          ["✦", "AI Chat"],
          ["◉", "Voice Assistant"],
          ["▣", "Camera Vision"],
          ["◎", "Web Search"],
          ["⌘", "AI Agent"],
        ].map(([icon, label]) => (
          <button
            key={label}
            className="flex gap-3 items-center p-3 rounded-lg text-sm text-gray-300 hover:bg-blue-500/10 hover:text-cyan-300 transition text-left"
            onClick={() => {
              if (label === "Camera Vision") {
                setCameraOn((value) => !value);
              }
            }}
          >
            <span className="text-cyan-400">{icon}</span>
            {label}
          </button>
        ))}

        <div className="mt-auto border-t border-white/10 pt-4 text-xs text-gray-500">
          ⚙ Settings
          <p className="mt-3">Free Account</p>
        </div>
      </aside>

      {/* Main */}
      <section className="flex-1 min-w-0 flex flex-col min-h-screen">
        <header className="h-16 shrink-0 border-b border-blue-400/10 flex items-center justify-between px-5 md:px-8">
          <div className="font-semibold">
            <span className="md:hidden">IHSAИ AI</span>
            <span className="hidden md:inline text-sm text-gray-400">
              AI Assistant / New Conversation
            </span>
          </div>

          <button className="text-sm border border-blue-400/20 rounded-full px-4 py-2 hover:bg-blue-500/10">
            Sign In
          </button>
        </header>

        <div className="flex-1 w-full max-w-6xl mx-auto px-4 py-8">
          {messages.length === 0 ? (
            <div className="grid lg:grid-cols-[1fr_1fr] gap-8 items-center min-h-[540px]">
              {/* Avatar */}
              <div className="text-center">
                <div className="relative max-w-[340px] mx-auto">
                  <div className="absolute inset-0 rounded-full bg-blue-500/20 blur-3xl" />

                  <img
                    src="/avatar.png"
                    alt="IHSAИ AI Avatar"
                    className="relative w-full aspect-square object-cover object-top rounded-[35px] border border-cyan-400/30 shadow-[0_0_45px_rgba(0,130,255,0.2)]"
                  />

                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-[#071426]/90 border border-cyan-400/30 px-5 py-2 text-sm whitespace-nowrap">
                    <span className="text-green-400">●</span>
                    {" "}IHSAИ AI ONLINE
                  </div>
                </div>

                <h2 className="text-3xl font-bold mt-7">
                  Hello, <span className="text-cyan-400">Human.</span>
                </h2>
                <p className="text-gray-400 mt-2">
                  Your personal AI assistant.
                </p>
              </div>

              {/* Welcome and features */}
              <div className="space-y-5">
                <div className="rounded-2xl border border-blue-400/20 bg-[#0b1528] p-6">
                  <p className="text-cyan-400 text-sm">
                    YOUR AI ASSISTANT
                  </p>
                  <h2 className="text-3xl font-bold mt-3">
                    Smarter Together.
                  </h2>
                  <p className="text-gray-400 text-sm mt-3">
                    Chat, explore, create and discover new
                    possibilities with IHSAИ AI.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {[
                    ["✦", "AI Chat", "Ask anything"],
                    ["◉", "Voice", "Talk to AI"],
                    ["▣", "Camera", "See your world"],
                    ["◎", "Explore", "Discover ideas"],
                  ].map(([icon, title, subtitle]) => (
                    <button
                      key={title}
                      onClick={() => {
                        if (title === "Camera") {
                          setCameraOn((value) => !value);
                        }
                        if (title === "AI Chat") {
                          document.getElementById("chat-input")?.focus();
                        }
                      }}
                      className="text-left rounded-xl border border-blue-400/15 bg-[#0b1528] p-4 hover:border-cyan-400/50 hover:bg-blue-500/10 transition"
                    >
                      <span className="text-xl text-cyan-400">
                        {icon}
                      </span>
                      <p className="font-semibold mt-3">{title}</p>
                      <p className="text-xs text-gray-500 mt-1">
                        {subtitle}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="max-w-3xl mx-auto space-y-5">
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`p-4 rounded-2xl max-w-[85%] ${
                    msg.role === "user"
                      ? "bg-blue-600 ml-auto"
                      : "bg-[#111d32]"
                  }`}
                >
                  {msg.text}
                </div>
              ))}
              <p className="text-xs text-gray-500 text-center">
                AI connection is not configured yet.
              </p>
            </div>
          )}

          {/* Camera preview */}
          {cameraOn && (
            <div className="max-w-xl mx-auto mt-8 rounded-2xl overflow-hidden border border-cyan-400/30 bg-[#0b1528]">
              <div className="flex justify-between items-center p-3">
                <span className="text-sm text-cyan-300">
                  Camera Preview
                </span>
                <button
                  onClick={() => setCameraOn(false)}
                  className="text-sm text-red-400"
                >
                  Turn Off
                </button>
              </div>

              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="w-full max-h-72 object-cover"
              />
              <p className="p-3 text-xs text-gray-500">
                Preview only. Camera video is not being sent to AI.
              </p>
            </div>
          )}

          {cameraError && (
            <p className="text-center text-sm text-red-400 mt-4">
              {cameraError}
            </p>
          )}
        </div>

        {/* Chat input */}
        <div className="w-full max-w-3xl mx-auto px-4 pb-6">
          <div className="rounded-2xl border border-blue-400/20 bg-[#0d1729] p-3 focus-within:border-cyan-400/60">
            <textarea
              id="chat-input"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  sendMessage();
                }
              }}
              placeholder="Message IHSAИ AI..."
              rows={2}
              className="w-full bg-transparent outline-none resize-none text-sm p-2 placeholder:text-gray-500"
            />

            <div className="flex items-center justify-between">
              <div className="flex gap-2">
                <button
                  onClick={() => setCameraOn((value) => !value)}
                  className="text-gray-400 hover:text-cyan-300 px-3 py-2 text-sm"
                >
                  ▣ Camera
                </button>
                <button
                  disabled
                  title="Voice will be connected in a later step"
                  className="text-gray-500 px-3 py-2 text-sm"
                >
                  ◉ Voice
                </button>
              </div>

              <button
                onClick={sendMessage}
                className="bg-blue-600 hover:bg-blue-500 rounded-xl px-5 py-2 text-sm font-medium transition"
              >
                Send ↑
              </button>
            </div>
          </div>

          <p className="text-center text-[11px] text-gray-600 mt-3">
            IHSAИ AI can make mistakes. Check important information.
          </p>
        </div>
      </section>
    </main>
  );
}
