import React, { useState } from 'react';
import Sidebar from './Sidebar';
import ChatList from './ChatList';
import ChatWindow from './ChatWindow';
import StatusView from './StatusView';
import CallsList from './CallsList';
import SettingsPanel from './SettingsPanel';
import CommunitiesView from './CommunitiesView';
import { contacts, groups, messages, currentUser } from '../mock/mockData';

const MainLayout = () => {
  const [activeTab, setActiveTab] = useState('chats'); // chats, status, calls, communities, settings
  const [selectedChat, setSelectedChat] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const allChats = [
    ...contacts.map(c => ({ ...c, type: 'contact' })),
    ...groups.map(g => ({ ...g, type: 'group' }))
  ].sort((a, b) => {
    const aMessages = messages[a.id] || [];
    const bMessages = messages[b.id] || [];
    const aLastMsg = aMessages[aMessages.length - 1];
    const bLastMsg = bMessages[bMessages.length - 1];
    return (bLastMsg?.timestamp || 0) - (aLastMsg?.timestamp || 0);
  });

  const filteredChats = allChats.filter(chat =>
    chat.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div style={{
      display: 'flex',
      height: '100vh',
      width: '100%',
      background: 'var(--whatsapp-dark-bg)'
    }}>
      {/* Sidebar */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} currentUser={currentUser} />

      {/* Middle Panel - Chat List or Other Views */}
      <div style={{
        width: activeTab === 'chats' ? '400px' : '100%',
        background: 'var(--whatsapp-dark-panel)',
        borderRight: '1px solid var(--whatsapp-border)',
        display: 'flex',
        flexDirection: 'column'
      }}>
        {activeTab === 'chats' && (
          <ChatList
            chats={filteredChats}
            selectedChat={selectedChat}
            setSelectedChat={setSelectedChat}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            messages={messages}
          />
        )}
        {activeTab === 'status' && <StatusView />}
        {activeTab === 'calls' && <CallsList />}
        {activeTab === 'communities' && <CommunitiesView />}
        {activeTab === 'settings' && <SettingsPanel currentUser={currentUser} />}
      </div>

      {/* Right Panel - Chat Window (only visible when chat selected) */}
      {activeTab === 'chats' && selectedChat && (
        <ChatWindow
          chat={selectedChat}
          messages={messages[selectedChat.id] || []}
          currentUser={currentUser}
          onClose={() => setSelectedChat(null)}
        />
      )}

      {/* Default screen when no chat selected */}
      {activeTab === 'chats' && !selectedChat && (
        <div style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',
          background: 'var(--whatsapp-dark-bg)',
          borderBottom: '6px solid var(--whatsapp-green)'
        }}>
          <div style={{
            width: '320px',
            height: '320px',
            background: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 200 200\'%3E%3Cpath fill=\'%2325D366\' d=\'M100 10c49.7 0 90 40.3 90 90s-40.3 90-90 90-90-40.3-90-90 40.3-90 90-90m0-10C44.8 0 0 44.8 0 100s44.8 100 100 100 100-44.8 100-100S155.2 0 100 0z\'/%3E%3Cpath fill=\'%2325D366\' d=\'M150 90l-40 40-20-20\'/%3E%3C/svg%3E")',
            backgroundSize: 'contain',
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'center',
            opacity: 0.1,
            marginBottom: '40px'
          }} />
          <h2 style={{ color: 'var(--whatsapp-text-primary)', fontSize: '32px', marginBottom: '12px' }}>WhatsApp Web</h2>
          <p style={{
            color: 'var(--whatsapp-text-secondary)',
            fontSize: '14px',
            textAlign: 'center',
            lineHeight: '1.6',
            maxWidth: '440px'
          }}>
            Send and receive messages without keeping your phone online.<br />
            Select a chat to start messaging.
          </p>
        </div>
      )}
    </div>
  );
};

export default MainLayout;
