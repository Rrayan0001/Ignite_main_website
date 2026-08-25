'use client';

import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { MessageSquare, X, Send, RotateCcw, Sparkles } from 'lucide-react';
import styles from './ChatWidget.module.css';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

const INITIAL_SUGGESTIONS = [
  '💳 Membership Rates',
  '📍 Branch Locations',
  '☕ Ignite Cafe Menu',
  '⏰ Operating Hours',
  '🏋️ 1-on-1 PT Plans',
  '🎟️ ₹250 Day Pass',
];

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'msg-welcome',
    role: 'assistant',
    content:
      "👋 **Welcome to IGNITE FITNESS Dharwad!**\n\nI'm your official AI Fitness Assistant. Ask me anything about our gyms, branch addresses, membership packages, personal training, or Ignite Cafe nutrition!",
    timestamp: 'Just now',
  },
];

function formatTime() {
  const now = new Date();
  return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

// Robust text formatter for markdown tables, bullet points, numbered lists, bold text, emojis, and links
function renderFormattedContent(text: string) {
  const lines = text.split('\n');
  const elements: React.ReactNode[] = [];
  let listItems: React.ReactNode[] = [];
  let tableRows: string[][] = [];
  let inTable = false;

  const formatInline = (str: string) => {
    // Replace <br> and <br/> with line breaks
    const subParts = str.split(/(<br\s*\/?>)/gi);
    return subParts.flatMap((sub, sIdx) => {
      if (sub.match(/<br\s*\/?>/i)) {
        return <br key={`br-${sIdx}`} />;
      }
      return sub
        .split(/(\*\*.*?\*\*|https?:\/\/[^\s)]+|\+91[\s-]?[0-9]{5}[\s-]?[0-9]{5})/g)
        .map((part, pIdx) => {
          if (!part) return null;
          if (part.startsWith('**') && part.endsWith('**')) {
            return <strong key={`${sIdx}-${pIdx}`}>{part.slice(2, -2)}</strong>;
          }
          if (part.startsWith('http://') || part.startsWith('https://')) {
            const isWa = part.includes('wa.me');
            return (
              <a
                key={`${sIdx}-${pIdx}`}
                href={part}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.chatLink}
              >
                {isWa ? '💬 WhatsApp' : 'Open Link ↗'}
              </a>
            );
          }
          if (part.startsWith('+91')) {
            const cleanTel = part.replace(/[^\d+]/g, '');
            return (
              <a
                key={`${sIdx}-${pIdx}`}
                href={`tel:${cleanTel}`}
                className={styles.phoneLink}
              >
                📞 {part}
              </a>
            );
          }
          return part;
        });
    });
  };

  const flushList = (key: string) => {
    if (listItems.length > 0) {
      elements.push(
        <ul key={key} style={{ margin: '6px 0 8px 4px', padding: 0, listStyle: 'none' }}>
          {listItems}
        </ul>
      );
      listItems = [];
    }
  };

  const flushTable = (key: string) => {
    if (tableRows.length > 0) {
      // Filter out separator lines like |---|---|
      const validRows = tableRows.filter(row => !row.every(cell => cell.trim().match(/^:?-+:?$/)));
      if (validRows.length > 0) {
        const header = validRows[0];
        const bodyRows = validRows.slice(1);
        elements.push(
          <div key={key} style={{ overflowX: 'auto', margin: '8px 0', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.12)' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px', textAlign: 'left' }}>
              <thead>
                <tr style={{ background: 'rgba(210, 4, 45, 0.15)', borderBottom: '1px solid rgba(255,255,255,0.15)' }}>
                  {header.map((col, cIdx) => (
                    <th key={cIdx} style={{ padding: '8px 10px', color: '#FFF', fontWeight: 700 }}>
                      {formatInline(col.trim())}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {bodyRows.map((row, rIdx) => (
                  <tr key={rIdx} style={{ borderBottom: rIdx < bodyRows.length - 1 ? '1px solid rgba(255,255,255,0.06)' : 'none', background: rIdx % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.02)' }}>
                    {row.map((cell, cIdx) => (
                      <td key={cIdx} style={{ padding: '8px 10px', color: 'var(--text-secondary, #E1E1E6)', verticalAlign: 'top' }}>
                        {formatInline(cell.trim())}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      }
      tableRows = [];
      inTable = false;
    }
  };

  lines.forEach((line, idx) => {
    const trimmed = line.trim();

    // Check for markdown table line (starts and ends with | or contains |)
    if (trimmed.startsWith('|') && trimmed.endsWith('|') && trimmed.length > 2) {
      flushList(`list-before-tbl-${idx}`);
      inTable = true;
      const cells = trimmed.slice(1, -1).split('|');
      tableRows.push(cells);
      return;
    } else if (inTable) {
      flushTable(`tbl-${idx}`);
    }

    // Empty line — flush any open list and add spacing
    if (!trimmed) {
      flushList(`list-${idx}`);
      elements.push(<div key={`sp-${idx}`} style={{ height: 6 }} />);
      return;
    }

    // Detect bullet patterns: "- ", "* ", "• ", or numbered "1. ", "2. " etc.
    const bulletMatch = trimmed.match(/^(?:[-*•]|\d+[.)]\s)/);
    if (bulletMatch) {
      const content = trimmed.replace(/^(?:[-*•]\s*|\d+[.)]\s*)/, '');
      listItems.push(
        <li key={`li-${idx}`} style={{
          display: 'flex',
          alignItems: 'flex-start',
          gap: 8,
          padding: '3px 0',
          fontSize: '13px',
          lineHeight: 1.55,
        }}>
          <span style={{ color: 'var(--accent-cherry, #D2042D)', flexShrink: 0, marginTop: 1, fontWeight: 'bold' }}>•</span>
          <span style={{ flex: 1 }}>{formatInline(content)}</span>
        </li>
      );
      return;
    }

    // Not a list item — flush any pending list
    flushList(`list-${idx}`);

    // Regular text line
    elements.push(
      <React.Fragment key={idx}>
        {formatInline(trimmed)}
        {idx < lines.length - 1 && <br />}
      </React.Fragment>
    );
  });

  // Flush remaining lists or tables
  flushList('list-end');
  flushTable('table-end');

  return elements;
}

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [hasUnread, setHasUnread] = useState(true);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const idCounterRef = useRef(0);
  const nextId = (prefix: string) => `${prefix}-${++idCounterRef.current}`;

  const scrollToBottom = (smooth = true) => {
    messagesEndRef.current?.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      // On desktop, auto-focus. On mobile touch, avoid sudden keyboard jump on open
      if (typeof window !== 'undefined' && window.innerWidth > 768) {
        setTimeout(() => inputRef.current?.focus(), 150);
      }
    }
  }, [isOpen, messages, isLoading]);

  // Dynamic mobile viewport handling (virtual keyboard resize support)
  useEffect(() => {
    if (!isOpen || typeof window === 'undefined') return;

    const handleVisualViewport = () => {
      if (window.visualViewport && window.innerWidth <= 768) {
        const height = window.visualViewport.height;
        document.documentElement.style.setProperty('--chat-vh', `${height}px`);
        scrollToBottom(false);
      }
    };

    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', handleVisualViewport);
      window.visualViewport.addEventListener('scroll', handleVisualViewport);
      handleVisualViewport();
    }

    return () => {
      if (window.visualViewport) {
        window.visualViewport.removeEventListener('resize', handleVisualViewport);
        window.visualViewport.removeEventListener('scroll', handleVisualViewport);
      }
      document.documentElement.style.removeProperty('--chat-vh');
    };
  }, [isOpen]);

  // Lock background scroll while chat is open
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  const handleSendMessage = async (textToSend?: string) => {
    const messageContent = (textToSend || input).trim();
    if (!messageContent || isLoading) return;

    const userMessage: ChatMessage = {
      id: nextId('user'),
      role: 'user',
      content: messageContent,
      timestamp: formatTime(),
    };

    setMessages((prev) => [...prev, userMessage]);
    if (!textToSend) setInput('');
    setIsLoading(true);

    try {
      // Build request context
      const chatPayload = [...messages, userMessage].map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: chatPayload }),
      });

      const data = await res.json();

      if (data.error) {
        setMessages((prev) => [
          ...prev,
          {
            id: nextId('bot'),
            role: 'assistant',
            content: `⚠️ ${data.error}`,
            timestamp: formatTime(),
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            id: nextId('bot'),
            role: 'assistant',
            content: data.content || "I couldn't get a response. Please try again.",
            timestamp: formatTime(),
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: nextId('bot'),
          role: 'assistant',
          content:
            "⚠️ Network connection issue. Please check your connection or contact our team directly at **+91 81979 17330**.",
          timestamp: formatTime(),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearChat = () => {
    setMessages(INITIAL_MESSAGES);
  };

  return (
    <div className={styles.container} id="ignite-chat-widget">
      {isOpen && (
        <div className={styles.chatWindow} role="dialog" aria-label="Ignite Fitness AI Assistant">
          {/* Header */}
          <div className={styles.chatHeader}>
            <div className={styles.headerLeft}>
              <div className={styles.avatarWrap}>
                <Image
                  src="/ignite_welcome_logo.png"
                  alt="IGNITE AI"
                  width={28}
                  height={28}
                  style={{ objectFit: 'contain' }}
                />
              </div>
              <div className={styles.headerInfo}>
                <span className={styles.botName}>IGNITE AI ASSISTANT</span>
                <div className={styles.statusRow}>
                  <span className={styles.statusDot} />
                  <span className={styles.statusText}>Online · PB Road Dharwad</span>
                </div>
              </div>
            </div>
            <div className={styles.headerActions}>
              <button
                className={styles.iconBtn}
                onClick={handleClearChat}
                title="Clear Chat History"
                aria-label="Clear chat"
              >
                <RotateCcw size={15} />
              </button>
              <button
                className={styles.iconBtn}
                onClick={() => setIsOpen(false)}
                title="Close Chat"
                aria-label="Close chat"
              >
                <X size={17} />
              </button>
            </div>
          </div>

          {/* Messages Area */}
          <div className={styles.messagesArea} aria-live="polite">
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`${styles.messageRow} ${isUser ? styles.userRow : styles.botRow}`}
                >
                  {!isUser && (
                    <div className={styles.msgAvatar}>
                      <Image
                        src="/ignite_welcome_logo.png"
                        alt="Bot"
                        width={20}
                        height={20}
                        style={{ objectFit: 'contain' }}
                      />
                    </div>
                  )}
                  <div>
                    <div className={`${styles.bubble} ${isUser ? styles.userBubble : styles.botBubble}`}>
                      {renderFormattedContent(msg.content)}
                    </div>
                    <div className={styles.timeText}>{msg.timestamp}</div>
                  </div>
                </div>
              );
            })}

            {isLoading && (
              <div className={`${styles.messageRow} ${styles.botRow}`}>
                <div className={styles.msgAvatar}>
                  <Image
                    src="/ignite_welcome_logo.png"
                    alt="Bot"
                    width={20}
                    height={20}
                    style={{ objectFit: 'contain' }}
                  />
                </div>
                <div className={styles.typingWrap}>
                  <span className={styles.typingDot} />
                  <span className={styles.typingDot} />
                  <span className={styles.typingDot} />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Prompt Chips */}
          <div className={styles.suggestionsWrap}>
            {INITIAL_SUGGESTIONS.map((chip, idx) => (
              <button
                key={idx}
                className={styles.chipBtn}
                onClick={() => handleSendMessage(chip.replace(/^[^\s]+\s/, ''))}
                disabled={isLoading}
              >
                <Sparkles size={11} color="var(--accent-cherry, #D2042D)" />
                {chip}
              </button>
            ))}
          </div>

          {/* Input Form */}
          <form
            className={styles.chatInputForm}
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
          >
            <input
              ref={inputRef}
              type="text"
              className={styles.inputField}
              placeholder="Ask about branches, pricing, timings..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isLoading}
            />
            <button
              type="submit"
              className={styles.sendBtn}
              disabled={!input.trim() || isLoading}
              aria-label="Send message"
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      )}

      {/* Floating Launcher Button */}
      <button
        className={`${styles.launcher} ${isOpen ? styles.launcherActive : ''}`}
        onClick={() => {
          setIsOpen(!isOpen);
          if (!isOpen) setHasUnread(false);
        }}
        aria-label={isOpen ? 'Close chat' : 'Open Ignite Fitness AI chat'}
        aria-expanded={isOpen}
      >
        {!isOpen && <span className={styles.launcherPulse} />}
        {!isOpen && hasUnread && <span className={styles.unreadBadge} />}
        {isOpen ? <X size={26} /> : <MessageSquare size={26} />}
      </button>
    </div>
  );
}
