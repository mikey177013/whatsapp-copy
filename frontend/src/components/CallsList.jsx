import React from 'react';
import { Phone, Video, PhoneIncoming, PhoneOutgoing, PhoneMissed, Plus } from 'lucide-react';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { calls } from '../mock/mockData';

const CallsList = () => {
  const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now - date;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (days === 0) {
      return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
    } else if (days === 1) {
      return 'Yesterday';
    } else {
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }
  };

  const getCallIcon = (call) => {
    if (call.status === 'missed') {
      return <PhoneMissed size={18} color="#f44336" />;
    }
    return call.direction === 'incoming' ? 
      <PhoneIncoming size={18} color="var(--whatsapp-green)" /> :
      <PhoneOutgoing size={18} color="var(--whatsapp-text-secondary)" />;
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Header */}
      <div style={{
        padding: '20px',
        borderBottom: '1px solid var(--whatsapp-border)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <h2 style={{ color: 'var(--whatsapp-text-primary)', fontSize: '24px', fontWeight: '600' }}>Calls</h2>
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
          <Plus size={24} color="var(--whatsapp-text-secondary)" />
        </button>
      </div>

      {/* Calls List */}
      <div style={{ flex: 1, overflowY: 'auto' }}>
        {calls.map(call => (
          <div
            key={call.id}
            style={{
              padding: '12px 20px',
              background: 'transparent',
              borderBottom: '1px solid var(--whatsapp-border)',
              cursor: 'pointer',
              transition: 'background 0.15s',
              display: 'flex',
              alignItems: 'center',
              gap: '12px'
            }}
            onMouseOver={(e) => e.currentTarget.style.background = 'var(--whatsapp-dark-hover)'}
            onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
          >
            <Avatar style={{ width: '50px', height: '50px' }}>
              <AvatarImage src={call.contactAvatar} alt={call.contactName} />
              <AvatarFallback style={{ background: 'var(--whatsapp-green)', color: 'white' }}>
                {call.contactName.charAt(0)}
              </AvatarFallback>
            </Avatar>

            <div style={{ flex: 1, minWidth: 0 }}>
              <h3 style={{
                color: call.status === 'missed' && call.direction === 'incoming' ? '#f44336' : 'var(--whatsapp-text-primary)',
                fontSize: '16px',
                fontWeight: '500',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap'
              }}>
                {call.contactName}
              </h3>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '2px' }}>
                {getCallIcon(call)}
                <span style={{ color: 'var(--whatsapp-text-secondary)', fontSize: '14px' }}>
                  {formatTime(call.timestamp)}
                  {call.duration > 0 && ` • ${formatDuration(call.duration)}`}
                </span>
              </div>
            </div>

            <button style={{
              width: '44px',
              height: '44px',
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
            onMouseOver={(e) => e.currentTarget.style.background = 'rgba(37, 211, 102, 0.1)'}
            onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}>
              {call.type === 'video' ? (
                <Video size={22} color="var(--whatsapp-green)" />
              ) : (
                <Phone size={22} color="var(--whatsapp-green)" />
              )}
            </button>
          </div>
        ))}
      </div>

      {/* Floating Action Button */}
      <button style={{
        position: 'absolute',
        bottom: '24px',
        right: '24px',
        width: '56px',
        height: '56px',
        borderRadius: '50%',
        background: 'var(--whatsapp-green)',
        border: 'none',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)',
        transition: 'transform 0.2s'
      }}
      onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
      onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}>
        <Phone size={24} color="white" />
      </button>
    </div>
  );
};

export default CallsList;
