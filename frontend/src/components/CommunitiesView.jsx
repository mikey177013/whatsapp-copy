import React from 'react';
import { Users, Plus, ChevronRight, Bell } from 'lucide-react';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';

const CommunitiesView = () => {
  const communities = [
    {
      id: 'comm-1',
      name: 'Tech Community',
      icon: 'https://api.dicebear.com/7.x/identicon/svg?seed=TechComm',
      description: 'Discuss latest tech trends',
      members: 234,
      groups: [
        { id: 'g1', name: 'Announcements', unread: 2 },
        { id: 'g2', name: 'General Discussion', unread: 5 },
        { id: 'g3', name: 'Projects', unread: 0 }
      ]
    },
    {
      id: 'comm-2',
      name: 'Sports Fans',
      icon: 'https://api.dicebear.com/7.x/identicon/svg?seed=SportsFans',
      description: 'For all sports enthusiasts',
      members: 567,
      groups: [
        { id: 'g4', name: 'News', unread: 8 },
        { id: 'g5', name: 'Live Matches', unread: 12 }
      ]
    }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Header */}
      <div style={{
        padding: '20px',
        borderBottom: '1px solid var(--whatsapp-border)'
      }}>
        <h2 style={{ color: 'var(--whatsapp-text-primary)', fontSize: '24px', fontWeight: '600', marginBottom: '8px' }}>
          Communities
        </h2>
        <p style={{ color: 'var(--whatsapp-text-secondary)', fontSize: '14px' }}>
          Stay connected with communities you care about
        </p>
      </div>

      {/* Create Community Button */}
      <div
        style={{
          padding: '16px 20px',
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
        <div style={{
          width: '50px',
          height: '50px',
          borderRadius: '12px',
          background: 'var(--whatsapp-green)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <Plus size={28} color="white" strokeWidth={2.5} />
        </div>
        <div>
          <h3 style={{ color: 'var(--whatsapp-text-primary)', fontSize: '16px', fontWeight: '500' }}>
            New community
          </h3>
        </div>
      </div>

      {/* Communities List */}
      <div style={{ flex: 1, overflowY: 'auto' }}>
        {communities.map(community => (
          <div key={community.id} style={{ marginBottom: '16px' }}>
            {/* Community Header */}
            <div
              style={{
                padding: '16px 20px',
                background: 'transparent',
                cursor: 'pointer',
                transition: 'background 0.15s',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                borderBottom: '1px solid var(--whatsapp-border)'
              }}
              onMouseOver={(e) => e.currentTarget.style.background = 'var(--whatsapp-dark-hover)'}
              onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
            >
              <Avatar style={{ width: '50px', height: '50px', borderRadius: '12px' }}>
                <AvatarImage src={community.icon} alt={community.name} />
                <AvatarFallback style={{ background: 'var(--whatsapp-green)', color: 'white', borderRadius: '12px' }}>
                  {community.name.charAt(0)}
                </AvatarFallback>
              </Avatar>

              <div style={{ flex: 1 }}>
                <h3 style={{ color: 'var(--whatsapp-text-primary)', fontSize: '16px', fontWeight: '600', marginBottom: '2px' }}>
                  {community.name}
                </h3>
                <p style={{ color: 'var(--whatsapp-text-secondary)', fontSize: '14px' }}>
                  {community.members} members
                </p>
              </div>

              <ChevronRight size={20} color="var(--whatsapp-text-secondary)" />
            </div>

            {/* Community Groups */}
            {community.groups.map(group => (
              <div
                key={group.id}
                style={{
                  padding: '12px 20px 12px 82px',
                  background: 'transparent',
                  cursor: 'pointer',
                  transition: 'background 0.15s',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between'
                }}
                onMouseOver={(e) => e.currentTarget.style.background = 'var(--whatsapp-dark-hover)'}
                onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <Bell size={18} color="var(--whatsapp-text-secondary)" />
                  <span style={{ color: 'var(--whatsapp-text-primary)', fontSize: '15px' }}>
                    {group.name}
                  </span>
                </div>
                {group.unread > 0 && (
                  <Badge style={{
                    background: 'var(--whatsapp-green)',
                    color: 'white',
                    borderRadius: '12px',
                    padding: '2px 8px',
                    fontSize: '12px',
                    fontWeight: '600'
                  }}>
                    {group.unread}
                  </Badge>
                )}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CommunitiesView;
