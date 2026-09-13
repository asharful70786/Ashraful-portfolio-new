"use client";

import { useEffect, useRef, useState } from "react";
import { SharedHeading } from "./shared-heading";
import styles from "./inquiry-chat.module.css";

const automatedReply = "This feature will be enabled soon.";

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M10 15V5m0 0L6.5 8.5M10 5l3.5 3.5" />
    </svg>
  );
}

/**
 * Renders a local-only project inquiry conversation.
 *
 * @returns {React.ReactNode} The interactive inquiry chat.
 */
export function InquiryChat() {
  const [draft, setDraft] = useState("");
  const [hasStarted, setHasStarted] = useState(false);
  const [messages, setMessages] = useState([]);
  const nextIdRef = useRef(1);
  const timersRef = useRef([]);

  useEffect(() => {
    const timers = timersRef.current;

    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, []);

  const submitMessage = () => {
    const content = draft.trim();

    if (!content) {
      return;
    }

    const userMessage = {
      id: nextIdRef.current,
      role: "user",
      content,
    };

    nextIdRef.current += 1;
    setDraft("");
    setMessages((currentMessages) => [...currentMessages, userMessage]);

    const timer = window.setTimeout(() => {
      const assistantMessage = {
        id: nextIdRef.current,
        role: "assistant",
        content: automatedReply,
      };

      nextIdRef.current += 1;
      setMessages((currentMessages) => [
        ...currentMessages,
        assistantMessage,
      ]);
    }, 460);

    timersRef.current.push(timer);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    submitMessage();
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      submitMessage();
    }
  };

  const handleDraftChange = (event) => {
    const nextDraft = event.target.value;

    setDraft(nextDraft);
    setHasStarted(nextDraft.length > 0 || messages.length > 0);
  };

  const handleClose = () => {
    setDraft("");
    setHasStarted(false);
  };

  return (
    <section
      className={styles.chat}
      data-chat-active={hasStarted}
      aria-label="Project conversation"
    >
      <button
        type="button"
        className={styles.closeButton}
        onClick={handleClose}
        aria-label="Close chat"
      >
        <span aria-hidden="true">×</span>
      </button>

      <div className={styles.chatLead}>
        <div className={styles.chatPrompt}>
          <SharedHeading
            subheading={
              <span className={styles.chatLabel}>
                <span className={styles.statusDot} aria-hidden="true" />
                Project assistant
              </span>
            }
            heading="Tell me what you need"
            description="Paste a brief or ask anything about your website."
            headingId="inquiry-title"
          />
        </div>
      </div>

      <div className={styles.conversation} aria-live="polite">
        {messages.length > 0 ? (
          messages.map((message) => (
            <div
              className={`${styles.message} ${styles[message.role]}`}
              key={message.id}
            >
              <span>{message.role === "user" ? "You" : "Ashraful"}</span>
              <p>{message.content}</p>
            </div>
          ))
        ) : null}
      </div>

      <form className={styles.composer} onSubmit={handleSubmit}>
        <label className={styles.srOnly} htmlFor="project-inquiry">
          Ask about your project
        </label>
        <textarea
          id="project-inquiry"
          name="project-inquiry"
          onChange={handleDraftChange}
          onKeyDown={handleKeyDown}
          placeholder="Describe your project..."
          rows={1}
          value={draft}
        />
        <button type="submit" disabled={!draft.trim()} aria-label="Send inquiry">
          <ArrowIcon />
        </button>
      </form>
    </section>
  );
}
