import { useEffect, useState } from "react";
import "../css/ChatBot.css";

function ChatBot({ medicineName }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    if (medicineName) {
      setMessages([
        {
          sender: "bot",
          text: `You are viewing information about "${medicineName}". Ask me anything about this medicine.`,
        },
      ]);
    }
  }, [medicineName]);

  const sendMessage = () => {
    if (!input.trim()) return;

    setMessages((prev) => [
      ...prev,
      { sender: "user", text: input },
      {
        sender: "bot",
        text: `This is a demo response about "${medicineName}". Backend will answer this later.`,
      },
    ]);

    setInput("");
  };

  return (
    <div className="tool-card">
      <div className="tool-header">Chat Bot</div>

      <div className="tool-body">
        {messages.length === 0 && (
          <div className="tool-placeholder">Messages will appear here</div>
        )}

        {messages.map((m, i) => (
          <div key={i} className={`chat-message ${m.sender}`}>
            {m.text}
          </div>
        ))}
      </div>

      <div className="tool-footer">
        <input
          placeholder="Ask about this medicine..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
      </div>
    </div>
  );
}

export default ChatBot;
