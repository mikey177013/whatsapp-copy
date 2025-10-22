import React from 'react';
import { Search, Filter, MessageSquarePlus } from 'lucide-react';
import { Input } from './ui/input';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';

const ChatList = ({ chats, selectedChat, setSelectedChat, searchQuery, setSearchQuery, messages }) => {
  const formatTime = (timestamp) => {
    if (!timestamp) return '';
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now - date;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (days === 0) {
      return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
    } else if (days === 1) {
      return 'Yesterday';
    } else if (days < 7) {
      return date.toLocaleDateString('en-US', { weekday: 'short' });
    } else {
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }
  };

  const getLastMessage = (chatId) => {
    const chatMessages = messages[chatId] || [];
    return chatMessages[chatMessages.length - 1];
  };

  return (
    <>
      {/* Header */}
      <div style={{
        padding: '16px',
        borderBottom: '1px solid var(--whatsapp-border)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
          <h2 style={{ color: 'var(--whatsapp-text-primary)', fontSize: '24px', fontWeight: '600' }}>Chats</h2>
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
              <MessageSquarePlus size={20} color="var(--whatsapp-text-secondary)" />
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
              <Filter size={20} color="var(--whatsapp-text-secondary)" />
            </button>
          </div>
        </div>

        {/* Search */}
        <div style={{ position: 'relative' }}>
          <Search size={18} color="var(--whatsapp-text-secondary)" style={{
            position: 'absolute',
            left: '12px',
            top: '50%',
            transform: 'translateY(-50%)'
          }} />
          <Input
            type="text"
            placeholder="Search or start new chat"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              background: 'var(--whatsapp-dark-bg)',
              border: '1px solid var(--whatsapp-border)',
              color: 'var(--whatsapp-text-primary)',
              paddingLeft: '40px',
              borderRadius: '8px'
            }}
          />
        </div>
      </div>

      {/* Chat List */}
      <div style={{
        flex: 1,
        overflowY: 'auto'
      }}>
        {chats.map(chat => {
          const lastMsg = getLastMessage(chat.id);
          const isSelected = selectedChat?.id === chat.id;

          return (
            <div
              key={chat.id}
              onClick={() => setSelectedChat(chat)}
              style={{
                padding: '12px 16px',
                background: isSelected ? 'var(--whatsapp-dark-hover)' : 'transparent',
                borderBottom: '1px solid var(--whatsapp-border)',
                cursor: 'pointer',
                transition: 'background 0.15s',
                display: 'flex',
                alignItems: 'center',
                gap: '12px'
              }}
              onMouseOver={(e) => {
                if (!isSelected) e.currentTarget.style.background = 'var(--whatsapp-dark-hover)';
              }}
              onMouseOut={(e) => {
                if (!isSelected) e.currentTarget.style.background = 'transparent';
              }}
            >
              <Avatar style={{ width: '50px', height: '50px', flexShrink: 0 }}>
                <AvatarImage src={chat.avatar} alt={chat.name} />
                <AvatarFallback style={{ background: 'var(--whatsapp-green)', color: 'white' }}>
                  {chat.name.charAt(0)}
                </AvatarFallback>
              </Avatar>

              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <h3 style={{
                    color: 'var(--whatsapp-text-primary)',
                    fontSize: '16px',
                    fontWeight: '500',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap'
                  }}>
                    {chat.name}
                  </h3>
                  <span style={{
                    color: chat.unreadCount > 0 ? 'var(--whatsapp-green)' : 'var(--whatsapp-text-secondary)',
                    fontSize: '12px',
                    flexShrink: 0,
                    marginLeft: '8px'
                  }}>
                    {lastMsg && formatTime(lastMsg.timestamp)}
                  </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <p style={{
                    color: 'var(--whatsapp-text-secondary)',
                    fontSize: '14px',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                    flex: 1
                  }}>
                    {lastMsg ? (
                      lastMsg.type === 'image' ? '📷 Photo' :
                      lastMsg.type === 'video' ? '🎥 Video' :
                      lastMsg.type === 'voice' ? '🎤 Voice message' :
                      lastMsg.content
                    ) : 'No messages yet'}
                  </p>
                  {chat.unreadCount > 0 && (
                    <Badge style={{
                      background: 'var(--whatsapp-green)',
                      color: 'white',
                      borderRadius: '12px',
                      padding: '2px 8px',
                      fontSize: '12px',
                      fontWeight: '600',
                      marginLeft: '8px',
                      flexShrink: 0
                    }}>
                      {chat.unreadCount}
                    </Badge>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default ChatList;
