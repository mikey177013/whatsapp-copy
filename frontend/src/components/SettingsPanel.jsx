import React, { useState } from 'react';
import { User, Lock, Bell, Shield, HelpCircle, Info, LogOut, Edit2, Camera, ChevronRight } from 'lucide-react';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { Switch } from './ui/switch';
import { Separator } from './ui/separator';

const SettingsPanel = ({ currentUser }) => {
  const [settings, setSettings] = useState({
    notifications: true,
    readReceipts: true,
    lastSeen: true,
    mediaAutoDownload: false,
    twoStepVerification: false
  });

  const [activeSection, setActiveSection] = useState('main'); // main, account, privacy, notifications, help

  const toggleSetting = (key) => {
    setSettings({ ...settings, [key]: !settings[key] });
  };

  if (activeSection === 'account') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        <div style={{
          padding: '20px',
          borderBottom: '1px solid var(--whatsapp-border)',
          display: 'flex',
          alignItems: 'center',
          gap: '12px'
        }}>
          <button
            onClick={() => setActiveSection('main')}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--whatsapp-text-primary)',
              cursor: 'pointer',
              fontSize: '18px'
            }}
          >
            ←
          </button>
          <h2 style={{ color: 'var(--whatsapp-text-primary)', fontSize: '24px', fontWeight: '600' }}>Account</h2>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: '20px' }}>
          <div style={{ textAlign: 'center', marginBottom: '30px' }}>
            <div style={{ position: 'relative', display: 'inline-block' }}>
              <Avatar style={{ width: '120px', height: '120px' }}>
                <AvatarImage src={currentUser.avatar} alt={currentUser.name} />
                <AvatarFallback style={{ background: 'var(--whatsapp-green)', color: 'white', fontSize: '48px' }}>
                  {currentUser.name.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <button style={{
                position: 'absolute',
                bottom: '0',
                right: '0',
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: 'var(--whatsapp-green)',
                border: '3px solid var(--whatsapp-dark-panel)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}>
                <Camera size={20} color="white" />
              </button>
            </div>
          </div>

          <div style={{ marginBottom: '24px' }}>
            <label style={{ color: 'var(--whatsapp-text-secondary)', fontSize: '13px', display: 'block', marginBottom: '8px' }}>
              Your name
            </label>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '12px 16px',
              background: 'var(--whatsapp-dark-bg)',
              borderRadius: '8px',
              cursor: 'pointer'
            }}>
              <span style={{ color: 'var(--whatsapp-text-primary)', fontSize: '16px' }}>{currentUser.name}</span>
              <Edit2 size={18} color="var(--whatsapp-text-secondary)" />
            </div>
          </div>

          <div style={{ marginBottom: '24px' }}>
            <label style={{ color: 'var(--whatsapp-text-secondary)', fontSize: '13px', display: 'block', marginBottom: '8px' }}>
              About
            </label>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '12px 16px',
              background: 'var(--whatsapp-dark-bg)',
              borderRadius: '8px',
              cursor: 'pointer'
            }}>
              <span style={{ color: 'var(--whatsapp-text-primary)', fontSize: '16px' }}>{currentUser.about}</span>
              <Edit2 size={18} color="var(--whatsapp-text-secondary)" />
            </div>
          </div>

          <div style={{ marginBottom: '24px' }}>
            <label style={{ color: 'var(--whatsapp-text-secondary)', fontSize: '13px', display: 'block', marginBottom: '8px' }}>
              Phone
            </label>
            <div style={{
              padding: '12px 16px',
              background: 'var(--whatsapp-dark-bg)',
              borderRadius: '8px'
            }}>
              <span style={{ color: 'var(--whatsapp-text-primary)', fontSize: '16px' }}>{currentUser.phone}</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (activeSection === 'privacy') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        <div style={{
          padding: '20px',
          borderBottom: '1px solid var(--whatsapp-border)',
          display: 'flex',
          alignItems: 'center',
          gap: '12px'
        }}>
          <button
            onClick={() => setActiveSection('main')}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--whatsapp-text-primary)',
              cursor: 'pointer',
              fontSize: '18px'
            }}
          >
            ←
          </button>
          <h2 style={{ color: 'var(--whatsapp-text-primary)', fontSize: '24px', fontWeight: '600' }}>Privacy</h2>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: '20px' }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '16px 0',
            borderBottom: '1px solid var(--whatsapp-border)'
          }}>
            <div>
              <h3 style={{ color: 'var(--whatsapp-text-primary)', fontSize: '16px', fontWeight: '500' }}>Last seen</h3>
              <p style={{ color: 'var(--whatsapp-text-secondary)', fontSize: '14px', marginTop: '4px' }}>Everyone</p>
            </div>
            <ChevronRight size={20} color="var(--whatsapp-text-secondary)" />
          </div>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '16px 0',
            borderBottom: '1px solid var(--whatsapp-border)'
          }}>
            <div>
              <h3 style={{ color: 'var(--whatsapp-text-primary)', fontSize: '16px', fontWeight: '500' }}>Profile photo</h3>
              <p style={{ color: 'var(--whatsapp-text-secondary)', fontSize: '14px', marginTop: '4px' }}>My contacts</p>
            </div>
            <ChevronRight size={20} color="var(--whatsapp-text-secondary)" />
          </div>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '16px 0',
            borderBottom: '1px solid var(--whatsapp-border)'
          }}>
            <div>
              <h3 style={{ color: 'var(--whatsapp-text-primary)', fontSize: '16px', fontWeight: '500' }}>About</h3>
              <p style={{ color: 'var(--whatsapp-text-secondary)', fontSize: '14px', marginTop: '4px' }}>Everyone</p>
            </div>
            <ChevronRight size={20} color="var(--whatsapp-text-secondary)" />
          </div>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '16px 0',
            borderBottom: '1px solid var(--whatsapp-border)'
          }}>
            <div>
              <h3 style={{ color: 'var(--whatsapp-text-primary)', fontSize: '16px', fontWeight: '500' }}>Read receipts</h3>
              <p style={{ color: 'var(--whatsapp-text-secondary)', fontSize: '14px', marginTop: '4px' }}>
                If turned off, you won't send or receive read receipts
              </p>
            </div>
            <Switch
              checked={settings.readReceipts}
              onCheckedChange={() => toggleSetting('readReceipts')}
            />
          </div>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '16px 0',
            borderBottom: '1px solid var(--whatsapp-border)'
          }}>
            <div>
              <h3 style={{ color: 'var(--whatsapp-text-primary)', fontSize: '16px', fontWeight: '500' }}>Blocked contacts</h3>
              <p style={{ color: 'var(--whatsapp-text-secondary)', fontSize: '14px', marginTop: '4px' }}>0 contacts</p>
            </div>
            <ChevronRight size={20} color="var(--whatsapp-text-secondary)" />
          </div>
        </div>
      </div>
    );
  }

  // Main Settings View
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Header */}
      <div style={{
        padding: '20px',
        borderBottom: '1px solid var(--whatsapp-border)'
      }}>
        <h2 style={{ color: 'var(--whatsapp-text-primary)', fontSize: '24px', fontWeight: '600' }}>Settings</h2>
      </div>

      {/* Profile Section */}
      <div
        style={{
          padding: '20px',
          background: 'transparent',
          borderBottom: '1px solid var(--whatsapp-border)',
          cursor: 'pointer',
          transition: 'background 0.15s',
          display: 'flex',
          alignItems: 'center',
          gap: '16px'
        }}
        onClick={() => setActiveSection('account')}
        onMouseOver={(e) => e.currentTarget.style.background = 'var(--whatsapp-dark-hover)'}
        onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
      >
        <Avatar style={{ width: '64px', height: '64px' }}>
          <AvatarImage src={currentUser.avatar} alt={currentUser.name} />
          <AvatarFallback style={{ background: 'var(--whatsapp-green)', color: 'white', fontSize: '24px' }}>
            {currentUser.name.charAt(0)}
          </AvatarFallback>
        </Avatar>
        <div style={{ flex: 1 }}>
          <h3 style={{ color: 'var(--whatsapp-text-primary)', fontSize: '18px', fontWeight: '500', marginBottom: '4px' }}>
            {currentUser.name}
          </h3>
          <p style={{ color: 'var(--whatsapp-text-secondary)', fontSize: '14px' }}>
            {currentUser.about}
          </p>
        </div>
      </div>

      {/* Settings Options */}
      <div style={{ flex: 1, overflowY: 'auto' }}>
        <div
          style={{
            padding: '16px 20px',
            background: 'transparent',
            cursor: 'pointer',
            transition: 'background 0.15s',
            display: 'flex',
            alignItems: 'center',
            gap: '16px'
          }}
          onClick={() => setActiveSection('account')}
          onMouseOver={(e) => e.currentTarget.style.background = 'var(--whatsapp-dark-hover)'}
          onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
        >
          <User size={24} color="var(--whatsapp-text-secondary)" />
          <div style={{ flex: 1 }}>
            <h3 style={{ color: 'var(--whatsapp-text-primary)', fontSize: '16px', fontWeight: '500' }}>Account</h3>
            <p style={{ color: 'var(--whatsapp-text-secondary)', fontSize: '14px', marginTop: '2px' }}>
              Privacy, security, change number
            </p>
          </div>
        </div>

        <div
          style={{
            padding: '16px 20px',
            background: 'transparent',
            cursor: 'pointer',
            transition: 'background 0.15s',
            display: 'flex',
            alignItems: 'center',
            gap: '16px'
          }}
          onClick={() => setActiveSection('privacy')}
          onMouseOver={(e) => e.currentTarget.style.background = 'var(--whatsapp-dark-hover)'}
          onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
        >
          <Lock size={24} color="var(--whatsapp-text-secondary)" />
          <div style={{ flex: 1 }}>
            <h3 style={{ color: 'var(--whatsapp-text-primary)', fontSize: '16px', fontWeight: '500' }}>Privacy</h3>
            <p style={{ color: 'var(--whatsapp-text-secondary)', fontSize: '14px', marginTop: '2px' }}>
              Block contacts, disappearing messages
            </p>
          </div>
        </div>

        <div
          style={{
            padding: '16px 20px',
            background: 'transparent',
            cursor: 'pointer',
            transition: 'background 0.15s',
            display: 'flex',
            alignItems: 'center',
            gap: '16px'
          }}
          onMouseOver={(e) => e.currentTarget.style.background = 'var(--whatsapp-dark-hover)'}
          onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
        >
          <Bell size={24} color="var(--whatsapp-text-secondary)" />
          <div style={{ flex: 1 }}>
            <h3 style={{ color: 'var(--whatsapp-text-primary)', fontSize: '16px', fontWeight: '500' }}>Notifications</h3>
            <p style={{ color: 'var(--whatsapp-text-secondary)', fontSize: '14px', marginTop: '2px' }}>
              Message, group & call tones
            </p>
          </div>
        </div>

        <div
          style={{
            padding: '16px 20px',
            background: 'transparent',
            cursor: 'pointer',
            transition: 'background 0.15s',
            display: 'flex',
            alignItems: 'center',
            gap: '16px'
          }}
          onMouseOver={(e) => e.currentTarget.style.background = 'var(--whatsapp-dark-hover)'}
          onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
        >
          <Shield size={24} color="var(--whatsapp-text-secondary)" />
          <div style={{ flex: 1 }}>
            <h3 style={{ color: 'var(--whatsapp-text-primary)', fontSize: '16px', fontWeight: '500' }}>Security</h3>
            <p style={{ color: 'var(--whatsapp-text-secondary)', fontSize: '14px', marginTop: '2px' }}>
              Two-step verification, encryption
            </p>
          </div>
        </div>

        <Separator style={{ margin: '12px 0', background: 'var(--whatsapp-border)' }} />

        <div
          style={{
            padding: '16px 20px',
            background: 'transparent',
            cursor: 'pointer',
            transition: 'background 0.15s',
            display: 'flex',
            alignItems: 'center',
            gap: '16px'
          }}
          onMouseOver={(e) => e.currentTarget.style.background = 'var(--whatsapp-dark-hover)'}
          onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
        >
          <HelpCircle size={24} color="var(--whatsapp-text-secondary)" />
          <div style={{ flex: 1 }}>
            <h3 style={{ color: 'var(--whatsapp-text-primary)', fontSize: '16px', fontWeight: '500' }}>Help</h3>
            <p style={{ color: 'var(--whatsapp-text-secondary)', fontSize: '14px', marginTop: '2px' }}>
              FAQ, contact us, privacy policy
            </p>
          </div>
        </div>

        <div
          style={{
            padding: '16px 20px',
            background: 'transparent',
            cursor: 'pointer',
            transition: 'background 0.15s',
            display: 'flex',
            alignItems: 'center',
            gap: '16px'
          }}
          onMouseOver={(e) => e.currentTarget.style.background = 'var(--whatsapp-dark-hover)'}
          onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
        >
          <LogOut size={24} color="#f44336" />
          <div style={{ flex: 1 }}>
            <h3 style={{ color: '#f44336', fontSize: '16px', fontWeight: '500' }}>Log out</h3>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPanel;
