import React, { useState } from 'react';
import { Plus, Camera, Type, Eye } from 'lucide-react';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { statuses, currentUser } from '../mock/mockData';
import { Dialog, DialogContent, DialogTrigger } from './ui/dialog';

const StatusView = () => {
  const [selectedStatus, setSelectedStatus] = useState(null);
  const [currentStatusIndex, setCurrentStatusIndex] = useState(0);

  const myStatus = {
    id: 'my-status',
    userId: currentUser.id,
    userName: currentUser.name,
    userAvatar: currentUser.avatar,
    items: [],
    viewedByUser: true
  };

  const formatTime = (timestamp) => {
    const now = new Date();
    const diff = now - new Date(timestamp);
    const hours = Math.floor(diff / (1000 * 60 * 60));
    if (hours < 1) return 'Just now';
    if (hours === 1) return '1 hour ago';
    if (hours < 24) return `${hours} hours ago`;
    return 'Yesterday';
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Header */}
      <div style={{
        padding: '20px',
        borderBottom: '1px solid var(--whatsapp-border)'
      }}>
        <h2 style={{ color: 'var(--whatsapp-text-primary)', fontSize: '24px', fontWeight: '600' }}>Status</h2>
      </div>

      {/* Status List */}
      <div style={{ flex: 1, overflowY: 'auto' }}>
        {/* My Status */}
        <div style={{ padding: '20px', borderBottom: '1px solid var(--whatsapp-border)' }}>
          <p style={{ color: 'var(--whatsapp-text-secondary)', fontSize: '13px', marginBottom: '12px', fontWeight: '500' }}>
            MY STATUS
          </p>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            cursor: 'pointer',
            padding: '8px',
            borderRadius: '8px',
            transition: 'background 0.2s'
          }}
          onMouseOver={(e) => e.currentTarget.style.background = 'var(--whatsapp-dark-hover)'}
          onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}>
            <div style={{ position: 'relative' }}>
              <Avatar style={{ width: '56px', height: '56px' }}>
                <AvatarImage src={currentUser.avatar} alt={currentUser.name} />
                <AvatarFallback style={{ background: 'var(--whatsapp-green)', color: 'white' }}>
                  {currentUser.name.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <div style={{
                position: 'absolute',
                bottom: 0,
                right: 0,
                width: '22px',
                height: '22px',
                background: 'var(--whatsapp-green)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '2px solid var(--whatsapp-dark-panel)'
              }}>
                <Plus size={14} color="white" strokeWidth={3} />
              </div>
            </div>
            <div>
              <h3 style={{ color: 'var(--whatsapp-text-primary)', fontSize: '16px', fontWeight: '500' }}>My status</h3>
              <p style={{ color: 'var(--whatsapp-text-secondary)', fontSize: '14px' }}>Add to my status</p>
            </div>
          </div>
        </div>

        {/* Recent Updates */}
        <div style={{ padding: '20px' }}>
          <p style={{ color: 'var(--whatsapp-text-secondary)', fontSize: '13px', marginBottom: '12px', fontWeight: '500' }}>
            RECENT UPDATES
          </p>
          {statuses.map(status => {
            const hasUnviewed = !status.viewedByUser;
            return (
              <Dialog key={status.id}>
                <DialogTrigger asChild>
                  <div
                    onClick={() => {
                      setSelectedStatus(status);
                      setCurrentStatusIndex(0);
                    }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '16px',
                      cursor: 'pointer',
                      padding: '8px',
                      borderRadius: '8px',
                      marginBottom: '8px',
                      transition: 'background 0.2s'
                    }}
                    onMouseOver={(e) => e.currentTarget.style.background = 'var(--whatsapp-dark-hover)'}
                    onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
                  >
                    <div style={{ position: 'relative' }}>
                      <div style={{
                        padding: '3px',
                        background: hasUnviewed ? 'var(--whatsapp-green)' : 'var(--whatsapp-text-secondary)',
                        borderRadius: '50%'
                      }}>
                        <Avatar style={{ width: '50px', height: '50px' }}>
                          <AvatarImage src={status.userAvatar} alt={status.userName} />
                          <AvatarFallback style={{ background: 'var(--whatsapp-green)', color: 'white' }}>
                            {status.userName.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                      </div>
                    </div>
                    <div style={{ flex: 1 }}>
                      <h3 style={{ color: 'var(--whatsapp-text-primary)', fontSize: '16px', fontWeight: '500' }}>
                        {status.userName}
                      </h3>
                      <p style={{ color: 'var(--whatsapp-text-secondary)', fontSize: '14px' }}>
                        {formatTime(status.items[status.items.length - 1].timestamp)}
                      </p>
                    </div>
                  </div>
                </DialogTrigger>
                <DialogContent style={{
                  background: '#000',
                  border: 'none',
                  maxWidth: '100vw',
                  width: '100vw',
                  height: '100vh',
                  padding: 0,
                  margin: 0
                }}>
                  {selectedStatus && (
                    <div style={{
                      width: '100%',
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      position: 'relative'
                    }}>
                      {/* Status Header */}
                      <div style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        padding: '20px',
                        background: 'linear-gradient(to bottom, rgba(0,0,0,0.7) 0%, transparent 100%)',
                        zIndex: 10
                      }}>
                        <div style={{ display: 'flex', gap: '4px', marginBottom: '16px' }}>
                          {selectedStatus.items.map((item, idx) => (
                            <div
                              key={item.id}
                              style={{
                                flex: 1,
                                height: '3px',
                                background: idx === currentStatusIndex ? 'white' : 'rgba(255,255,255,0.3)',
                                borderRadius: '2px'
                              }}
                            />
                          ))}
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                          <Avatar style={{ width: '40px', height: '40px' }}>
                            <AvatarImage src={selectedStatus.userAvatar} alt={selectedStatus.userName} />
                            <AvatarFallback>{selectedStatus.userName.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div>
                            <h3 style={{ color: 'white', fontSize: '16px', fontWeight: '600' }}>{selectedStatus.userName}</h3>
                            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '13px' }}>
                              {formatTime(selectedStatus.items[currentStatusIndex].timestamp)}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Status Content */}
                      <div style={{
                        flex: 1,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: '#000'
                      }}>
                        {selectedStatus.items[currentStatusIndex].type === 'image' ? (
                          <img
                            src={selectedStatus.items[currentStatusIndex].content}
                            alt="Status"
                            style={{
                              maxWidth: '100%',
                              maxHeight: '100%',
                              objectFit: 'contain'
                            }}
                          />
                        ) : (
                          <div style={{
                            width: '100%',
                            height: '100%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            background: selectedStatus.items[currentStatusIndex].backgroundColor || 'var(--whatsapp-green)',
                            padding: '40px'
                          }}>
                            <p style={{
                              color: 'white',
                              fontSize: '32px',
                              fontWeight: '600',
                              textAlign: 'center',
                              maxWidth: '600px'
                            }}>
                              {selectedStatus.items[currentStatusIndex].content}
                            </p>
                          </div>
                        )}
                      </div>

                      {/* Navigation */}
                      <div style={{
                        position: 'absolute',
                        bottom: '40px',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        display: 'flex',
                        gap: '12px'
                      }}>
                        {currentStatusIndex > 0 && (
                          <button
                            onClick={() => setCurrentStatusIndex(currentStatusIndex - 1)}
                            style={{
                              padding: '12px 24px',
                              background: 'rgba(255,255,255,0.2)',
                              border: 'none',
                              borderRadius: '24px',
                              color: 'white',
                              cursor: 'pointer',
                              fontSize: '14px',
                              fontWeight: '600'
                            }}
                          >
                            Previous
                          </button>
                        )}
                        {currentStatusIndex < selectedStatus.items.length - 1 && (
                          <button
                            onClick={() => setCurrentStatusIndex(currentStatusIndex + 1)}
                            style={{
                              padding: '12px 24px',
                              background: 'rgba(255,255,255,0.2)',
                              border: 'none',
                              borderRadius: '24px',
                              color: 'white',
                              cursor: 'pointer',
                              fontSize: '14px',
                              fontWeight: '600'
                            }}
                          >
                            Next
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </DialogContent>
              </Dialog>
            );
          })}
        </div>

        {/* Quick Actions */}
        <div style={{
          position: 'absolute',
          bottom: '24px',
          right: '24px',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px'
        }}>
          <button style={{
            width: '56px',
            height: '56px',
            borderRadius: '50%',
            background: 'var(--whatsapp-dark-hover)',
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
            <Type size={24} color="var(--whatsapp-text-primary)" />
          </button>
          <button style={{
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
            <Camera size={24} color="white" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default StatusView;
