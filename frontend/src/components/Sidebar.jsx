import React, { useState } from 'react';
import { MessageSquare, Radio, Users, Phone, Settings, MoreVertical, Menu } from 'lucide-react';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';

const Sidebar = ({ activeTab, setActiveTab, currentUser }) => {
  const [showMenu, setShowMenu] = useState(false);

  const menuItems = [
    { id: 'chats', icon: MessageSquare, label: 'Chats' },
    { id: 'status', icon: Radio, label: 'Status' },
    { id: 'communities', icon: Users, label: 'Communities' },
    { id: 'calls', icon: Phone, label: 'Calls' },
    { id: 'settings', icon: Settings, label: 'Settings' }
  ];

  return (
    <div style={{
      width: '80px',
      background: 'var(--whatsapp-dark-panel)',
      borderRight: '1px solid var(--whatsapp-border)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      paddingTop: '20px',
      paddingBottom: '20px'
    }}>
      {/* Menu Button */}
      <Popover open={showMenu} onOpenChange={setShowMenu}>
        <PopoverTrigger asChild>
          <button style={{
            width: '48px',
            height: '48px',
            borderRadius: '12px',
            background: 'transparent',
            border: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            marginBottom: '20px',
            transition: 'background 0.2s'
          }}
          onMouseOver={(e) => e.currentTarget.style.background = 'var(--whatsapp-dark-hover)'}
          onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}>
            <Menu size={24} color="var(--whatsapp-text-secondary)" />
          </button>
        </PopoverTrigger>
        <PopoverContent style={{
          background: 'var(--whatsapp-dark-panel)',
          border: '1px solid var(--whatsapp-border)',
          padding: '8px',
          marginLeft: '10px'
        }}>
          <div>
            <button style={{
              width: '100%',
              padding: '12px 16px',
              background: 'transparent',
              border: 'none',
              color: 'var(--whatsapp-text-primary)',
              textAlign: 'left',
              cursor: 'pointer',
              borderRadius: '4px',
              transition: 'background 0.2s'
            }}
            onMouseOver={(e) => e.target.style.background = 'var(--whatsapp-dark-hover)'}
            onMouseOut={(e) => e.target.style.background = 'transparent'}>
              New Group
            </button>
            <button style={{
              width: '100%',
              padding: '12px 16px',
              background: 'transparent',
              border: 'none',
              color: 'var(--whatsapp-text-primary)',
              textAlign: 'left',
              cursor: 'pointer',
              borderRadius: '4px',
              transition: 'background 0.2s'
            }}
            onMouseOver={(e) => e.target.style.background = 'var(--whatsapp-dark-hover)'}
            onMouseOut={(e) => e.target.style.background = 'transparent'}>
              New Community
            </button>
            <button style={{
              width: '100%',
              padding: '12px 16px',
              background: 'transparent',
              border: 'none',
              color: 'var(--whatsapp-text-primary)',
              textAlign: 'left',
              cursor: 'pointer',
              borderRadius: '4px',
              transition: 'background 0.2s'
            }}
            onMouseOver={(e) => e.target.style.background = 'var(--whatsapp-dark-hover)'}
            onMouseOut={(e) => e.target.style.background = 'transparent'}>
              Starred Messages
            </button>
            <button style={{
              width: '100%',
              padding: '12px 16px',
              background: 'transparent',
              border: 'none',
              color: 'var(--whatsapp-text-primary)',
              textAlign: 'left',
              cursor: 'pointer',
              borderRadius: '4px',
              transition: 'background 0.2s'
            }}
            onMouseOver={(e) => e.target.style.background = 'var(--whatsapp-dark-hover)'}
            onMouseOut={(e) => e.target.style.background = 'transparent'}>
              Archived Chats
            </button>
          </div>
        </PopoverContent>
      </Popover>

      {/* Navigation Items */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {menuItems.map(item => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '12px',
                background: isActive ? 'var(--whatsapp-dark-hover)' : 'transparent',
                border: isActive ? '1px solid var(--whatsapp-green)' : 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'all 0.2s',
                position: 'relative'
              }}
              onMouseOver={(e) => {
                if (!isActive) e.currentTarget.style.background = 'var(--whatsapp-dark-hover)';
              }}
              onMouseOut={(e) => {
                if (!isActive) e.currentTarget.style.background = 'transparent';
              }}
              title={item.label}
            >
              <Icon size={24} color={isActive ? 'var(--whatsapp-green)' : 'var(--whatsapp-text-secondary)'} />
            </button>
          );
        })}
      </div>

      {/* User Avatar */}
      <Avatar style={{ width: '40px', height: '40px', cursor: 'pointer' }}>
        <AvatarImage src={currentUser.avatar} alt={currentUser.name} />
        <AvatarFallback style={{ background: 'var(--whatsapp-green)', color: 'white' }}>
          {currentUser.name.charAt(0)}
        </AvatarFallback>
      </Avatar>
    </div>
  );
};

export default Sidebar;
