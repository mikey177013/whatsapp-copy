# WhatsApp Clone - API Contracts & Implementation Plan

## Overview
This document outlines the API contracts, mock data replacement strategy, and implementation plan for converting the frontend-only WhatsApp clone into a full-stack application.

## Current Mock Data (in /app/frontend/src/mock/mockData.js)

### 1. User Authentication & Profile
**Mock Data:**
- `currentUser`: User profile (id, phone, name, avatar, about, lastSeen, online)

**To Replace With:**
- Real JWT-based authentication
- User registration/login APIs
- Profile management APIs

### 2. Contacts
**Mock Data:**
- `contacts[]`: Array of contact objects with online status

**To Replace With:**
- Contact list from database
- Real-time online status via WebSocket

### 3. Messages
**Mock Data:**
- `messages{}`: Object with chatId as key and array of messages

**To Replace With:**
- Real-time messaging via WebSocket
- Message persistence in MongoDB
- Message status updates (sent, delivered, read)

### 4. Groups & Communities
**Mock Data:**
- `groups[]`: Group information
- Community structures in CommunitiesView

**To Replace With:**
- Group management APIs
- Community creation and management

### 5. Status/Stories
**Mock Data:**
- `statuses[]`: Status updates with images/text

**To Replace With:**
- Status posting APIs
- 24-hour auto-expiration logic
- View tracking

### 6. Calls
**Mock Data:**
- `calls[]`: Call history

**To Replace With:**
- WebRTC for voice/video calls
- Call history tracking

### 7. Business Features
**Mock Data:**
- `businessCatalog[]`: Product listings

**To Replace With:**
- Business profile APIs
- Product catalog management

---

## API Contracts

### Authentication APIs

#### POST /api/auth/send-otp
```json
Request:
{
  "phone": "+1234567890",
  "name": "John Doe"
}

Response:
{
  "success": true,
  "message": "OTP sent successfully",
  "sessionId": "session-uuid"
}
```

#### POST /api/auth/verify-otp
```json
Request:
{
  "phone": "+1234567890",
  "otp": "123456",
  "sessionId": "session-uuid"
}

Response:
{
  "success": true,
  "token": "jwt-token",
  "user": {
    "id": "user-id",
    "phone": "+1234567890",
    "name": "John Doe",
    "avatar": "url",
    "about": "Hey there! I am using WhatsApp"
  }
}
```

#### GET /api/auth/me
```json
Headers: { "Authorization": "Bearer jwt-token" }

Response:
{
  "user": { /* user object */ }
}
```

### User Profile APIs

#### PUT /api/users/profile
```json
Request:
{
  "name": "New Name",
  "about": "New status",
  "avatar": "base64-image-or-url"
}

Response:
{
  "success": true,
  "user": { /* updated user */ }
}
```

#### GET /api/users/contacts
```json
Response:
{
  "contacts": [
    {
      "id": "contact-id",
      "name": "Alice Johnson",
      "phone": "+1234567891",
      "avatar": "url",
      "about": "Busy",
      "online": true,
      "lastSeen": "2025-01-22T10:30:00Z"
    }
  ]
}
```

### Messaging APIs

#### WebSocket Events

**Client → Server:**
- `join_chat`: Join a specific chat room
- `send_message`: Send a message
- `typing`: User is typing
- `message_read`: Mark message as read
- `reaction`: Add/remove reaction

**Server → Client:**
- `new_message`: New message received
- `message_status`: Message status update (sent/delivered/read)
- `user_typing`: Someone is typing
- `user_online`: User online status change

#### GET /api/chats
```json
Response:
{
  "chats": [
    {
      "id": "chat-id",
      "type": "contact" | "group",
      "name": "Alice Johnson",
      "avatar": "url",
      "lastMessage": {
        "content": "Hello!",
        "timestamp": "2025-01-22T10:30:00Z",
        "senderId": "user-id"
      },
      "unreadCount": 3
    }
  ]
}
```

#### GET /api/chats/:chatId/messages
```json
Query: { "limit": 50, "before": "message-id" }

Response:
{
  "messages": [
    {
      "id": "msg-id",
      "senderId": "user-id",
      "content": "Hello!",
      "type": "text" | "image" | "video" | "voice" | "document",
      "timestamp": "2025-01-22T10:30:00Z",
      "status": "sent" | "delivered" | "read",
      "reactions": [
        { "emoji": "❤️", "userId": "user-id" }
      ],
      "replyTo": "msg-id" | null
    }
  ],
  "hasMore": true
}
```

#### POST /api/messages
```json
Request:
{
  "chatId": "chat-id",
  "content": "Hello!",
  "type": "text",
  "replyTo": "msg-id" | null
}

Response:
{
  "message": { /* message object */ }
}
```

#### POST /api/messages/media
```json
FormData:
{
  "chatId": "chat-id",
  "file": File,
  "type": "image" | "video" | "document",
  "caption": "Optional caption"
}

Response:
{
  "message": { /* message with media URL */ }
}
```

### Group APIs

#### POST /api/groups
```json
Request:
{
  "name": "Family",
  "description": "Family group",
  "participants": ["user-id-1", "user-id-2"],
  "avatar": "base64-or-url"
}

Response:
{
  "group": { /* group object */ }
}
```

#### PUT /api/groups/:groupId
```json
Request:
{
  "name": "Updated Name",
  "description": "New description"
}
```

#### POST /api/groups/:groupId/participants
```json
Request:
{
  "userIds": ["user-id-3", "user-id-4"]
}
```

#### DELETE /api/groups/:groupId/participants/:userId
```json
Response:
{
  "success": true
}
```

### Status APIs

#### POST /api/status
```json
Request:
{
  "type": "text" | "image" | "video",
  "content": "text-or-url",
  "backgroundColor": "#25D366" // for text status
}

Response:
{
  "status": { /* status object */ }
}
```

#### GET /api/status
```json
Response:
{
  "statuses": [
    {
      "userId": "user-id",
      "userName": "Alice",
      "userAvatar": "url",
      "items": [/* status items */],
      "viewedByUser": false
    }
  ]
}
```

#### POST /api/status/:statusId/view
```json
Response:
{
  "success": true
}
```

### Call APIs

#### POST /api/calls/initiate
```json
Request:
{
  "recipientId": "user-id",
  "type": "voice" | "video"
}

Response:
{
  "callId": "call-id",
  "signalingData": { /* WebRTC signaling data */ }
}
```

#### GET /api/calls/history
```json
Response:
{
  "calls": [
    {
      "id": "call-id",
      "contactId": "user-id",
      "type": "voice" | "video",
      "direction": "incoming" | "outgoing",
      "status": "completed" | "missed",
      "timestamp": "2025-01-22T10:30:00Z",
      "duration": 1245
    }
  ]
}
```

### Community APIs

#### POST /api/communities
```json
Request:
{
  "name": "Tech Community",
  "description": "For tech enthusiasts",
  "icon": "base64-or-url"
}
```

#### GET /api/communities
```json
Response:
{
  "communities": [/* community objects */]
}
```

---

## Database Schema (MongoDB)

### Collections

1. **users**
   - _id, phone, name, avatar, about, passwordHash (for 2FA), createdAt, lastSeen, online

2. **contacts**
   - _id, userId, contactUserId, addedAt

3. **chats**
   - _id, type (contact/group), participants[], name, avatar, description, createdAt, updatedAt

4. **messages**
   - _id, chatId, senderId, content, type, timestamp, status, reactions[], replyTo, mediaUrl

5. **groups**
   - _id, name, description, avatar, participants[], admins[], createdAt

6. **statuses**
   - _id, userId, items[], createdAt, expiresAt (24h auto-delete)

7. **calls**
   - _id, callerId, recipientId, type, status, timestamp, duration

8. **communities**
   - _id, name, description, icon, groups[], members[], admins[], createdAt

9. **business_profiles**
   - _id, userId, businessName, description, catalog[], hours, address

---

## Frontend Integration Plan

### Files to Update:

1. **App.js**
   - Add AuthContext for token management
   - Add WebSocket provider

2. **AuthScreen.jsx**
   - Replace mock OTP with real API calls
   - Store JWT token in localStorage

3. **MainLayout.jsx**
   - Fetch chats from API on mount
   - Connect to WebSocket for real-time updates

4. **ChatWindow.jsx**
   - Load messages from API
   - Send messages via WebSocket
   - Handle real-time message status updates

5. **StatusView.jsx**
   - Fetch statuses from API
   - Upload status media to server

6. **CallsList.jsx**
   - Fetch call history from API
   - Integrate WebRTC for actual calls

7. **CommunitiesView.jsx**
   - Fetch communities from API
   - Real-time updates via WebSocket

8. **SettingsPanel.jsx**
   - Update profile via API
   - Upload avatar

---

## Implementation Priority

### Phase 1: Core Messaging
1. Authentication (OTP/JWT)
2. User profiles
3. Contacts
4. Text messaging (WebSocket)
5. Message persistence

### Phase 2: Media & Status
1. Image/video uploads
2. Status/Stories
3. Voice notes
4. Document sharing

### Phase 3: Groups & Calls
1. Group creation/management
2. Group messaging
3. Voice/Video calls (WebRTC)
4. Call history

### Phase 4: Advanced Features
1. Communities
2. Business features
3. Disappearing messages
4. Message reactions
5. Encryption

### Phase 5: Polish
1. Push notifications
2. Search functionality
3. Message forwarding
4. Archived chats
5. Starred messages

---

## WebSocket Implementation

### Connection:
```javascript
const ws = new WebSocket(`ws://backend-url/ws?token=${jwt_token}`);
```

### Event Handling:
```javascript
ws.on('new_message', (message) => {
  // Add message to chat
});

ws.on('message_status', (data) => {
  // Update message status
});

ws.on('user_online', (data) => {
  // Update user online status
});
```

---

## Security Considerations

1. **Authentication:**
   - JWT tokens with expiration
   - Refresh token mechanism
   - OTP rate limiting

2. **Message Encryption:**
   - End-to-end encryption (optional Phase 2)
   - HTTPS for all API calls
   - WSS for WebSocket

3. **File Upload:**
   - File size limits
   - File type validation
   - Virus scanning
   - S3 or cloud storage

4. **Rate Limiting:**
   - Message sending rate limits
   - API call rate limits
   - WebSocket connection limits

---

## Technology Stack

### Backend:
- FastAPI (Python)
- Motor (Async MongoDB driver)
- WebSocket support
- JWT authentication
- File upload handling

### Frontend:
- React with existing structure
- WebSocket client
- Axios for HTTP requests
- Context API for state management

### Database:
- MongoDB (already configured)

### Real-time:
- WebSocket for messaging
- WebRTC for calls

---

This document will guide the backend implementation and ensure seamless integration with the existing frontend.
