import { useEffect, useState, type ChangeEvent, type SubmitEvent } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  createMessage,
  fetchConversation,
  suggestAiReply,
  updateConversationStatus,
  type ConversationDetail,
  type ConversationStatus,
  type MessageSender,
} from '../api/conversations';
import { getCurrentWorkspaceId } from '../auth/tokenStorage';

export function ConversationDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [conversation, setConversation] = useState<ConversationDetail | null>(null);
  const [body, setBody] = useState('');
  const [sender, setSender] = useState<MessageSender>('AGENT');
  const [suggestedReply, setSuggestedReply] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [sendingMessage, setSendingMessage] = useState(false);
  const [suggestingReply, setSuggestingReply] = useState(false);
  const currentWorkspaceId = getCurrentWorkspaceId();

  useEffect(() => {
    async function loadConversation() {
      if (!currentWorkspaceId) {
        setError('No workspace selected');
        setLoading(false);
        return;
      }

      if (!id) {
        setError('Conversation id is missing');
        setLoading(false);
        return;
      }

      try {
        const data = await fetchConversation(currentWorkspaceId, id);
        setConversation(data);
      } catch {
        setError('Failed to load conversation');
      } finally {
        setLoading(false);
      }
    }

    void loadConversation();
  }, [currentWorkspaceId, id]);

  async function handleSendMessage(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!currentWorkspaceId) {
      setError('No workspace selected');
      return;
    }

    if (!id) {
      setError('Conversation id is missing');
      return;
    }

    setSendingMessage(true);
    setError(null);

    try {
      const message = await createMessage(currentWorkspaceId, id, {
        body,
        sender,
      });

      setConversation((currentConversation) => {
        if (!currentConversation) {
          return currentConversation;
        }

        return {
          ...currentConversation,
          messages: [...currentConversation.messages, message],
          updatedAt: message.createdAt,
        };
      });
      setBody('');
      setSender('AGENT');
    } catch {
      setError('Failed to send message');
    } finally {
      setSendingMessage(false);
    }
  }

  async function handleStatusChange(event: ChangeEvent<HTMLSelectElement>) {
    if (!currentWorkspaceId || !id) {
      return;
    }

    const nextStatus = event.target.value as ConversationStatus;

    try {
      const updatedConversation = await updateConversationStatus(
        currentWorkspaceId,
        id,
        nextStatus,
      );
      setConversation(updatedConversation);
    } catch {
      setError('Failed to update status');
    }
  }

  async function handleSuggestReply() {
    if (!currentWorkspaceId || !id) {
      setError('No workspace or conversation selected');
      return;
    }

    setSuggestingReply(true);
    setError(null);

    try {
      const result = await suggestAiReply(currentWorkspaceId, id);
      setSuggestedReply(result.answer);
    } catch {
      setError('Failed to suggest AI reply');
    } finally {
      setSuggestingReply(false);
    }
  }

  function handleUseSuggestedReply() {
    setBody(suggestedReply);
    setSender('AGENT');
  }

  function handleBodyChange(event: ChangeEvent<HTMLTextAreaElement>) {
    setBody(event.target.value);
  }

  function handleSenderChange(event: ChangeEvent<HTMLSelectElement>) {
    setSender(event.target.value as MessageSender);
  }

  if (loading) {
    return (
      <section className="page-section">
        <div className="skeleton-card">Loading conversation...</div>
      </section>
    );
  }

  if (!conversation) {
    return (
      <main className="page-section">
        <Link to="/inbox" className="subtle-link">
          ← Back to inbox
        </Link>
        <h1>Conversation not found</h1>
        {error && <p className="alert alert-error">{error}</p>}
      </main>
    );
  }

  return (
    <main className="page-section conversation-page">
      <Link to="/inbox" className="subtle-link">
        ← Back to inbox
      </Link>

      <header className="page-header hero-header">
        <div>
          <div className="eyebrow">Active conversation</div>
          <h1>{conversation.subject ?? 'No subject'}</h1>
          <p>
            {conversation.customer.name ? `${conversation.customer.name} — ` : ''}
            {conversation.customer.email}
          </p>
        </div>
        <label className="conversation-status-control">
          <span>Status</span>
          <select value={conversation.status} onChange={handleStatusChange}>
            <option value="OPEN">Open</option>
            <option value="PENDING">Pending</option>
            <option value="RESOLVED">Resolved</option>
            <option value="CLOSED">Closed</option>
          </select>
        </label>
      </header>

      {error && <p className="alert alert-error">{error}</p>}

      <div className="conversation-detail-layout">
        <div className="stack">
          <section className="panel-card conversation-thread">
            <div className="panel-heading">
              <div>
                <h2>Message history</h2>
                <p>{conversation.messages.length} messages in this conversation.</p>
              </div>
              <span className={`status-badge status-${conversation.status.toLowerCase()}`}>
                {conversation.status}
              </span>
            </div>

            {conversation.messages.length === 0 ? (
              <div className="empty-state compact">No messages yet.</div>
            ) : (
              <ol className="message-list">
                {conversation.messages.map((message) => (
                  <li
                    key={message.id}
                    className={`message-item message-${message.sender.toLowerCase()}`}
                  >
                    <div className="message-meta">
                      <strong>{message.sender === 'AGENT' ? 'Support agent' : message.sender}</strong>
                      <small>{new Date(message.createdAt).toLocaleString()}</small>
                    </div>
                    <p>{message.body}</p>
                  </li>
                ))}
              </ol>
            )}
          </section>

          <section className="panel-card">
            <div className="panel-heading">
              <div>
                <h2>Send a reply</h2>
                <p>Respond directly or start with the AI-generated draft.</p>
              </div>
            </div>
            <form onSubmit={handleSendMessage} className="form-stack message-compose-form">
              <label className="field-label" htmlFor="sender">
                Sender
                <select id="sender" value={sender} onChange={handleSenderChange}>
                  <option value="AGENT">Agent</option>
                  <option value="CUSTOMER">Customer</option>
                  <option value="SYSTEM">System</option>
                </select>
              </label>

              <label className="field-label" htmlFor="message-body">
                Message
                <textarea
                  id="message-body"
                  value={body}
                  onChange={handleBodyChange}
                  rows={5}
                  placeholder="Write a helpful response..."
                />
              </label>

              <button
                type="submit"
                className="button button-primary"
                disabled={sendingMessage || !body.trim()}
              >
                {sendingMessage ? 'Sending...' : 'Send message'}
              </button>
            </form>
          </section>
        </div>

        <aside className="panel-card ai-suggestion-panel">
          <div className="panel-heading">
            <div>
              <div className="eyebrow">RAG copilot</div>
              <h2>AI suggested reply</h2>
              <p>Draft a response grounded in published workspace documents.</p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleSuggestReply}
            disabled={suggestingReply}
            className="button button-primary full-width"
          >
            {suggestingReply ? 'Searching knowledge base...' : 'Generate AI reply'}
          </button>

          {suggestedReply ? (
            <div className="suggested-reply-card">
              <span className="answer-label">Suggested response</span>
              <p>{suggestedReply}</p>
              <button
                type="button"
                onClick={handleUseSuggestedReply}
                className="button button-secondary full-width"
              >
                Use in message box
              </button>
            </div>
          ) : (
            <div className="empty-state compact ai-suggestion-empty">
              <strong>Ready when you are</strong>
              <span>Generate a reply from the latest customer message and your knowledge base.</span>
            </div>
          )}

          <div className="ai-process-list">
            <span><strong>1</strong> Find latest customer question</span>
            <span><strong>2</strong> Retrieve relevant policy chunks</span>
            <span><strong>3</strong> Generate a grounded response</span>
          </div>
        </aside>
      </div>
    </main>
  );
}
