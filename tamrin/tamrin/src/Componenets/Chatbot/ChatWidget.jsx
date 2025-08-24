import { useState, useRef } from "react";
import img  from "./botLogo.png"
import classes from "./Chatwidget.module.css";

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Hi! ሰላም 👋 How can I help you today?" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const boxRef = useRef(null);

  async function send() {
    if (!input.trim() || loading) return;
    const next = [...messages, { role: "user", content: input.trim() }];
    setMessages(next);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: next.map(({ role, content }) => ({ role, content }))
        })
      });
      const data = await res.json();
      setMessages(m => [...m, { role: "assistant", content: data.reply || "…" }]);
    } catch {
      setMessages(m => [...m, { role: "assistant", content: "⚠️ Sorry, I had trouble replying." }]);
    } finally {
      setLoading(false);
      requestAnimationFrame(() => {
        if (boxRef.current) boxRef.current.scrollTop = boxRef.current.scrollHeight;
      });
    }
  }

  function onKey(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  }

  return (
    <>
      {/* Floating button */}
      <button
        onClick={() => setOpen(o => !o)}
        className={classes.fab}
        aria-label="Open chat"
      >
        {open ? <div className={classes.closeBtn}>⨉</div>: <img src={img} alt="AI Logo" className={classes.logo} />}
      </button>

      {/* Chat window */}
      {open && (
        <div className={classes.chatbox}>
          <div className={classes.header}>Customer support</div>

          <div ref={boxRef} className={classes.messages}>
            {messages.map((m, i) => (
              <div
                key={i}
                className={`${classes.bubble} ${
                  m.role === "user" ? classes.user : classes.assistant
                }`}
              >
                {m.content}
              </div>
            ))}
            {loading && <div className={classes.loading}>Thinking…</div>}
          </div>

          <div className={classes.inputRow}>
            <textarea
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={onKey}
              rows={2}
              placeholder="Type your message..."
              className={classes.textarea}
            />
            <button onClick={send} disabled={loading} className={classes.sendBtn}>
              ➤
            </button>
          </div>
        </div>
      )}
    </>
  );
}
