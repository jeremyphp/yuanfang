import { ArrowLeft, MoreVertical, Plus, Send, Smile } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { cn } from "../lib/utils";

type Message = {
  id: string;
  text: string;
  sender: "user" | "provider" | "system";
  time: string;
};

export function Chat() {
  const navigate = useNavigate();
  const [inputText, setInputText] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "您好，欢迎咨询极客安装服务中心！请问有什么可以帮您？",
      sender: "provider",
      time: "10:00",
    },
    {
      id: "2",
      text: "我想了解一下OpenClaw线上安装的具体流程。",
      sender: "user",
      time: "10:01",
    },
    {
      id: "3",
      text: "好的。线上安装主要分为三个步骤：1. 环境检查与准备；2. 核心组件部署；3. 联调与测试。整个过程大约需要2-4小时，期间需要您提供服务器的SSH权限。",
      sender: "provider",
      time: "10:02",
    },
  ]);

  const handleSend = () => {
    if (!inputText.trim()) return;
    
    const newMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: "user",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    
    setMessages([...messages, newMessage]);
    setInputText("");
    
    // Simulate provider response
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          text: "收到您的消息，稍后会有技术专员为您详细解答。",
          sender: "provider",
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    }, 1000);
  };

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 h-screen flex flex-col max-w-2xl mx-auto w-full">
      {/* Header */}
      <header className="flex-none flex items-center bg-white/90 dark:bg-slate-900/90 backdrop-blur-md p-4 border-b border-slate-200 dark:border-slate-800 justify-between z-10">
        <button 
          onClick={() => navigate(-1)}
          className="flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div className="flex flex-col items-center flex-1">
          <h2 className="text-lg font-bold leading-tight tracking-tight">极客安装服务中心</h2>
          <span className="text-[10px] text-green-500 font-medium">当前在线</span>
        </div>
        <button className="flex size-10 items-center justify-center rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
          <MoreVertical className="w-5 h-5" />
        </button>
      </header>

      {/* Chat Area */}
      <main className="flex-1 overflow-y-auto p-4 space-y-6">
        <div className="flex justify-center">
          <span className="bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400 text-[10px] px-2 py-1 rounded-full">
            昨天 10:00
          </span>
        </div>

        {messages.map((msg) => (
          <div
            key={msg.id}
            className={cn(
              "flex w-full",
              msg.sender === "user" ? "justify-end" : "justify-start"
            )}
          >
            <div
              className={cn(
                "max-w-[75%] flex flex-col gap-1",
                msg.sender === "user" ? "items-end" : "items-start"
              )}
            >
              <div className="flex items-end gap-2">
                {msg.sender === "provider" && (
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                    <span className="text-primary text-xs font-bold">极客</span>
                  </div>
                )}
                <div
                  className={cn(
                    "px-4 py-2.5 rounded-2xl text-sm leading-relaxed",
                    msg.sender === "user"
                      ? "bg-primary text-white rounded-br-sm shadow-sm shadow-primary/20"
                      : "bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-bl-sm shadow-sm border border-slate-100 dark:border-slate-700"
                  )}
                >
                  {msg.text}
                </div>
              </div>
              <span className="text-[10px] text-slate-400 px-10">{msg.time}</span>
            </div>
          </div>
        ))}
      </main>

      {/* Input Area */}
      <footer className="flex-none bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 p-3 pb-safe">
        <div className="flex items-center gap-2">
          <button className="p-2 text-slate-500 hover:text-primary transition-colors">
            <Plus className="w-6 h-6" />
          </button>
          <div className="flex-1 flex items-center bg-slate-100 dark:bg-slate-800 rounded-full px-4 py-2 border border-transparent focus-within:border-primary/30 transition-colors">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="输入消息..."
              className="flex-1 bg-transparent border-none outline-none text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
            />
            <button className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors">
              <Smile className="w-5 h-5" />
            </button>
          </div>
          <button
            onClick={handleSend}
            disabled={!inputText.trim()}
            className="p-2.5 bg-primary text-white rounded-full hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-95 shadow-sm shadow-primary/20"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </footer>
    </div>
  );
}
