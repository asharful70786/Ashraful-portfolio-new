"use client";

import { useEffect, useRef, useState } from "react";
import { SharedHeading } from "./shared-heading";
import styles from "./inquiry-chat.module.css";

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M10 15V5m0 0L6.5 8.5M10 5l3.5 3.5" />
    </svg>
  );
}

/**
 * Renders an AI-powered project inquiry conversation.
 *
 * @returns {React.ReactNode} The interactive inquiry chat.
 */
export function InquiryChat() {
  const [draft, setDraft] = useState("");
  const [hasStarted, setHasStarted] = useState(false);
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const conversationRef = useRef(null);

  useEffect(() => {
    const conversation = conversationRef.current;

    if (conversation) {
      conversation.scrollTop = conversation.scrollHeight;
    }
  }, [messages, isLoading, errorMessage]);

  const submitMessage = async () => {
    const content = draft.trim();

    if (!content || isLoading) {
      return;
    }

    const nextMessages = [...messages, { role: "user", content }];
    setDraft("");
    setMessages(nextMessages);
    setHasStarted(true);
    setErrorMessage("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages }),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          [result.error, result.details].filter(Boolean).join(" ") ||
            "The assistant could not respond.",
        );
      }

      setMessages([...nextMessages, { role: "assistant", content: result.message }]);
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsLoading(false);
    }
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
    setMessages([]);
    setHasStarted(false);
    setErrorMessage("");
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
            heading="Ask me anything"
            description="Tell me what you’re building, and I’ll point you in the right direction."
            headingId="inquiry-title"
          />
        </div>
      </div>

      <div
        ref={conversationRef}
        className={styles.conversation}
        aria-live="polite"
        aria-busy={isLoading}
      >
        {messages.length > 0 ? (
          messages.map((message, index) => (
            <div
              className={`${styles.message} ${styles[message.role]}`}
              key={`${message.role}-${index}`}
            >
              <span>{message.role === "user" ? "You" : "Ashraful"}</span>
              <p>{message.content}</p>
            </div>
          ))
        ) : null}
        {isLoading ? <p className={styles.loadingMessage}>Thinking…</p> : null}
        {errorMessage ? <p className={styles.errorMessage}>{errorMessage}</p> : null}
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
          maxLength={1600}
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
