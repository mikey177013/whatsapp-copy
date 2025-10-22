import React, { useState, useRef, useEffect } from 'react';
import { Phone, Video, Search, MoreVertical, Smile, Paperclip, Mic, Send, X, ThumbsUp, Heart, Laugh, Frown, Angry } from 'lucide-react';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { Input } from './ui/input';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { messages as mockMessages } from '../mock/mockData';

const ChatWindow = ({ chat, messages: initialMessages, currentUser, onClose }) => {
  const [messages, setMessages] = useState(initialMessages);
  const [newMessage, setNewMessage] = useState('');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [replyingTo, setReplyingTo] = useState(null);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
  };

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      const msg = {
        id: `msg-${Date.now()}`,
        senderId: currentUser.id,
        content: newMessage,
        type: 'text',
        timestamp: new Date(),
        status: 'sent',
        reactions: [],
        replyTo: replyingTo
      };
      setMessages([...messages, msg]);
      setNewMessage('');
      setReplyingTo(null);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleReaction = (messageId, emoji) => {
    setMessages(messages.map(msg => {
      if (msg.id === messageId) {
        const existingReaction = msg.reactions.find(r => r.userId === currentUser.id);
        if (existingReaction) {
          return {
            ...msg,
            reactions: msg.reactions.filter(r => r.userId !== currentUser.id)
          };
        } else {
          return {
            ...msg,
            reactions: [...msg.reactions, { emoji, userId: currentUser.id }]
          };
        }
      }
      return msg;
    }));
  };

  const reactionEmojis = ['❤️', '😂', '😮', '😢', '🙏', '👍'];

  return (
    <div style={{
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      background: 'var(--whatsapp-dark-bg)',
      position: 'relative'
    }}>
      {/* Header */}
      <div style={{
        padding: '16px 20px',
        background: 'var(--whatsapp-dark-panel)',
        borderBottom: '1px solid var(--whatsapp-border)',
        display: 'flex',
        alignItems: 'center',
        gap: '12px'
      }}>
        <Avatar style={{ width: '42px', height: '42px', cursor: 'pointer' }}>
          <AvatarImage src={chat.avatar} alt={chat.name} />
          <AvatarFallback style={{ background: 'var(--whatsapp-green)', color: 'white' }}>
            {chat.name.charAt(0)}
          </AvatarFallback>
        </Avatar>

        <div style={{ flex: 1, cursor: 'pointer' }}>
          <h3 style={{ color: 'var(--whatsapp-text-primary)', fontSize: '16px', fontWeight: '500' }}>
            {chat.name}
          </h3>
          <p style={{ color: 'var(--whatsapp-text-secondary)', fontSize: '13px' }}>
            {chat.online ? 'online' : `last seen ${formatTime(chat.lastSeen)}`}
          </p>
        </div>

        <div style={{ display: 'flex', gap: '12px' }}>
          <button style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            background: 'transparent',
            border: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'background 0.2s'
          }}
          onMouseOver={(e) => e.currentTarget.style.background = 'var(--whatsapp-dark-hover)'}
          onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}>
            <Video size={20} color="var(--whatsapp-text-secondary)" />
          </button>
          <button style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            background: 'transparent',
            border: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'background 0.2s'
          }}
          onMouseOver={(e) => e.currentTarget.style.background = 'var(--whatsapp-dark-hover)'}
          onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}>
            <Phone size={20} color="var(--whatsapp-text-secondary)" />
          </button>
          <button style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            background: 'transparent',
            border: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'background 0.2s'
          }}
          onMouseOver={(e) => e.currentTarget.style.background = 'var(--whatsapp-dark-hover)'}
          onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}>
            <Search size={20} color="var(--whatsapp-text-secondary)" />
          </button>
          <button style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            background: 'transparent',
            border: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'background 0.2s'
          }}
          onMouseOver={(e) => e.currentTarget.style.background = 'var(--whatsapp-dark-hover)'}
          onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}>
            <MoreVertical size={20} color="var(--whatsapp-text-secondary)" />
          </button>
        </div>
      </div>

      {/* Messages Area */}
      <div style={{
        flex: 1,
        overflowY: 'auto',
        padding: '20px',
        backgroundImage: 'radial-gradient(circle at 10% 20%, rgba(37, 211, 102, 0.05) 0%, transparent 20%), radial-gradient(circle at 90% 80%, rgba(37, 211, 102, 0.03) 0%, transparent 20%)',
        backgroundSize: 'cover'
      }}>
        {messages.map((msg, index) => {
          const isOwn = msg.senderId === currentUser.id;
          const showAvatar = !isOwn && (index === messages.length - 1 || messages[index + 1]?.senderId !== msg.senderId);

          return (
            <div
              key={msg.id}
              style={{
                display: 'flex',
                justifyContent: isOwn ? 'flex-end' : 'flex-start',
                marginBottom: '8px',
                alignItems: 'flex-end',
                gap: '8px'
              }}
            >
              {!isOwn && showAvatar && (
                <Avatar style={{ width: '32px', height: '32px' }}>
                  <AvatarImage src={chat.avatar} alt={chat.name} />
                  <AvatarFallback style={{ background: 'var(--whatsapp-green)', color: 'white', fontSize: '12px' }}>
                    {chat.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
              )}
              {!isOwn && !showAvatar && <div style={{ width: '32px' }} />}

              <div style={{ position: 'relative', maxWidth: '65%' }}>
                <div
                  style={{
                    padding: msg.type === 'image' ? '4px' : '8px 12px',
                    background: isOwn ? 'var(--whatsapp-message-out)' : 'var(--whatsapp-message-in)',
                    borderRadius: '8px',
                    boxShadow: '0 1px 2px rgba(0, 0, 0, 0.2)',
                    position: 'relative'
                  }}
                >
                  {msg.replyTo && (
                    <div style={{
                      padding: '8px',
                      background: 'rgba(0, 0, 0, 0.2)',
                      borderRadius: '6px',
                      marginBottom: '6px',
                      borderLeft: '3px solid var(--whatsapp-green)'
                    }}>
                      <p style={{ color: 'var(--whatsapp-green)', fontSize: '12px', fontWeight: '600' }}>Replying to</p>
                      <p style={{ color: 'var(--whatsapp-text-secondary)', fontSize: '13px' }}>
                        {messages.find(m => m.id === msg.replyTo)?.content.substring(0, 50)}
                      </p>
                    </div>
                  )}

                  {msg.type === 'text' && (
                    <p style={{
                      color: 'var(--whatsapp-text-primary)',
                      fontSize: '14.5px',
                      lineHeight: '1.5',
                      wordBreak: 'break-word',
                      margin: 0
                    }}>
                      {msg.content}
                    </p>
                  )}

                  {msg.type === 'image' && (
                    <div>
                      <img
                        src={msg.content}
                        alt="Shared"
                        style={{
                          maxWidth: '300px',
                          width: '100%',
                          borderRadius: '6px',
                          display: 'block'
                        }}
                      />
                      {msg.caption && (
                        <p style={{
                          color: 'var(--whatsapp-text-primary)',
                          fontSize: '14px',
                          marginTop: '8px',
                          padding: '0 8px 4px'
                        }}>
                          {msg.caption}
                        </p>
                      )}
                    </div>
                  )}

                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'flex-end',
                    gap: '4px',
                    marginTop: msg.type === 'image' ? '4px' : '2px',
                    paddingTop: '2px'
                  }}>
                    <span style={{ color: 'var(--whatsapp-text-secondary)', fontSize: '11px' }}>
                      {formatTime(msg.timestamp)}
                    </span>
                    {isOwn && (
                      <span style={{ fontSize: '16px', lineHeight: '1' }}>
                        {msg.status === 'sent' ? '✓' : msg.status === 'delivered' ? '✓✓' : '✓✓'}
                      </span>
                    )}
                  </div>
                </div>

                {/* Reactions */}
                {msg.reactions.length > 0 && (
                  <div style={{
                    position: 'absolute',
                    bottom: '-12px',
                    right: isOwn ? '8px' : 'auto',
                    left: isOwn ? 'auto' : '8px',
                    background: 'var(--whatsapp-dark-panel)',
                    borderRadius: '12px',
                    padding: '2px 8px',
                    boxShadow: '0 1px 4px rgba(0, 0, 0, 0.3)',
                    display: 'flex',
                    gap: '2px'
                  }}>
                    {msg.reactions.map((reaction, idx) => (
                      <span key={idx} style={{ fontSize: '14px' }}>{reaction.emoji}</span>
                    ))}
                  </div>
                )}

                {/* Quick Reactions (on hover) */}
                <Popover>
                  <PopoverTrigger asChild>
                    <button style={{
                      position: 'absolute',
                      top: '-8px',
                      right: isOwn ? 'auto' : '0',
                      left: isOwn ? '0' : 'auto',
                      width: '24px',
                      height: '24px',
                      borderRadius: '50%',
                      background: 'var(--whatsapp-dark-panel)',
                      border: '1px solid var(--whatsapp-border)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      opacity: 0,
                      transition: 'opacity 0.2s'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.opacity = '1'}
                    className="reaction-trigger">
                      <Smile size={14} color="var(--whatsapp-text-secondary)" />
                    </button>
                  </PopoverTrigger>
                  <PopoverContent style={{
                    background: 'var(--whatsapp-dark-panel)',
                    border: '1px solid var(--whatsapp-border)',
                    padding: '8px',
                    borderRadius: '12px'
                  }}>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      {reactionEmojis.map(emoji => (
                        <button
                          key={emoji}
                          onClick={() => handleReaction(msg.id, emoji)}
                          style={{
                            background: 'transparent',
                            border: 'none',
                            fontSize: '20px',
                            cursor: 'pointer',
                            padding: '4px',
                            borderRadius: '6px',
                            transition: 'background 0.2s'
                          }}
                          onMouseOver={(e) => e.target.style.background = 'var(--whatsapp-dark-hover)'}
                          onMouseOut={(e) => e.target.style.background = 'transparent'}
                        >
                          {emoji}
                        </button>
                      ))}
                    </div>
                  </PopoverContent>
                </Popover>
              </div>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* Reply Preview */}
      {replyingTo && (
        <div style={{
          background: 'var(--whatsapp-dark-panel)',
          padding: '12px 20px',
          borderLeft: '4px solid var(--whatsapp-green)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div>
            <p style={{ color: 'var(--whatsapp-green)', fontSize: '13px', fontWeight: '600' }}>Replying to {chat.name}</p>
            <p style={{ color: 'var(--whatsapp-text-secondary)', fontSize: '14px' }}>
              {messages.find(m => m.id === replyingTo)?.content.substring(0, 50)}
            </p>
          </div>
          <button
            onClick={() => setReplyingTo(null)}
            style={{
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              padding: '4px'
            }}
          >
            <X size={20} color="var(--whatsapp-text-secondary)" />
          </button>
        </div>
      )}

      {/* Input Area */}
      <div style={{
        padding: '16px 20px',
        background: 'var(--whatsapp-dark-panel)',
        borderTop: '1px solid var(--whatsapp-border)',
        display: 'flex',
        alignItems: 'flex-end',
        gap: '12px'
      }}>
        <button style={{
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          background: 'transparent',
          border: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          transition: 'background 0.2s',
          flexShrink: 0
        }}
        onMouseOver={(e) => e.currentTarget.style.background = 'var(--whatsapp-dark-hover)'}
        onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}>
          <Smile size={24} color="var(--whatsapp-text-secondary)" />
        </button>

        <button style={{
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          background: 'transparent',
          border: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          transition: 'background 0.2s',
          flexShrink: 0
        }}
        onMouseOver={(e) => e.currentTarget.style.background = 'var(--whatsapp-dark-hover)'}
        onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}>
          <Paperclip size={22} color="var(--whatsapp-text-secondary)" />
        </button>

        <div style={{ flex: 1, position: 'relative' }}>
          <Input
            ref={inputRef}
            type="text"
            placeholder="Type a message"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            style={{
              background: 'var(--whatsapp-dark-bg)',
              border: '1px solid var(--whatsapp-border)',
              color: 'var(--whatsapp-text-primary)',
              padding: '12px 16px',
              borderRadius: '8px',
              fontSize: '15px',
              resize: 'none',
              maxHeight: '100px'
            }}
          />
        </div>

        {newMessage.trim() ? (
          <button
            onClick={handleSendMessage}
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: 'var(--whatsapp-green)',
              border: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'background 0.2s',
              flexShrink: 0
            }}
            onMouseOver={(e) => e.currentTarget.style.background = '#20bd5f'}
            onMouseOut={(e) => e.currentTarget.style.background = 'var(--whatsapp-green)'}
          >
            <Send size={20} color="white" />
          </button>
        ) : (
          <button style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            background: 'transparent',
            border: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'background 0.2s',
            flexShrink: 0
          }}
          onMouseOver={(e) => e.currentTarget.style.background = 'var(--whatsapp-dark-hover)'}
          onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}>
            <Mic size={24} color="var(--whatsapp-text-secondary)" />
          </button>
        )}
      </div>
    </div>
  );
};

export default ChatWindow;
