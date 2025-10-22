export const currentUser = {
  id: 'user-1',
  phone: '+1234567890',
  name: 'You',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=You',
  about: 'Hey there! I am using WhatsApp',
  lastSeen: new Date(),
  online: true
};

export const contacts = [
  {
    id: 'contact-1',
    name: 'Alice Johnson',
    phone: '+1234567891',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alice',
    about: 'Busy',
    online: true,
    lastSeen: new Date(),
    unreadCount: 3
  },
  {
    id: 'contact-2',
    name: 'Bob Smith',
    phone: '+1234567892',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bob',
    about: 'At work',
    online: false,
    lastSeen: new Date(Date.now() - 1000 * 60 * 15),
    unreadCount: 0
  },
  {
    id: 'contact-3',
    name: 'Carol Williams',
    phone: '+1234567893',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Carol',
    about: 'Available',
    online: true,
    lastSeen: new Date(),
    unreadCount: 1
  },
  {
    id: 'contact-4',
    name: 'David Brown',
    phone: '+1234567894',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David',
    about: 'Hey there! I am using WhatsApp',
    online: false,
    lastSeen: new Date(Date.now() - 1000 * 60 * 60 * 2),
    unreadCount: 0
  },
  {
    id: 'contact-5',
    name: 'Emma Davis',
    phone: '+1234567895',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma',
    about: 'Living my best life',
    online: false,
    lastSeen: new Date(Date.now() - 1000 * 60 * 30),
    unreadCount: 0
  }
];

export const groups = [
  {
    id: 'group-1',
    name: 'Family',
    avatar: 'https://api.dicebear.com/7.x/identicon/svg?seed=Family',
    description: 'Family group',
    participants: ['contact-1', 'contact-2', 'contact-3'],
    admins: ['user-1'],
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 30),
    unreadCount: 5
  },
  {
    id: 'group-2',
    name: 'Work Team',
    avatar: 'https://api.dicebear.com/7.x/identicon/svg?seed=WorkTeam',
    description: 'Work discussions',
    participants: ['contact-4', 'contact-5'],
    admins: ['user-1', 'contact-4'],
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 60),
    unreadCount: 0
  }
];

export const messages = {
  'contact-1': [
    {
      id: 'msg-1',
      senderId: 'contact-1',
      content: 'Hey! How are you?',
      type: 'text',
      timestamp: new Date(Date.now() - 1000 * 60 * 30),
      status: 'read',
      reactions: []
    },
    {
      id: 'msg-2',
      senderId: 'user-1',
      content: "I'm good! How about you?",
      type: 'text',
      timestamp: new Date(Date.now() - 1000 * 60 * 25),
      status: 'read',
      reactions: [{ emoji: '👍', userId: 'contact-1' }]
    },
    {
      id: 'msg-3',
      senderId: 'contact-1',
      content: 'https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?w=800',
      type: 'image',
      timestamp: new Date(Date.now() - 1000 * 60 * 20),
      status: 'read',
      caption: 'Check out this view!',
      reactions: []
    },
    {
      id: 'msg-4',
      senderId: 'user-1',
      content: 'Wow! Beautiful!',
      type: 'text',
      timestamp: new Date(Date.now() - 1000 * 60 * 15),
      status: 'read',
      reactions: [{ emoji: '❤️', userId: 'contact-1' }]
    },
    {
      id: 'msg-5',
      senderId: 'contact-1',
      content: 'Want to meet up this weekend?',
      type: 'text',
      timestamp: new Date(Date.now() - 1000 * 60 * 5),
      status: 'delivered',
      reactions: []
    }
  ],
  'contact-2': [
    {
      id: 'msg-6',
      senderId: 'user-1',
      content: 'Are you available for the meeting?',
      type: 'text',
      timestamp: new Date(Date.now() - 1000 * 60 * 60),
      status: 'read',
      reactions: []
    },
    {
      id: 'msg-7',
      senderId: 'contact-2',
      content: 'Yes, at 3 PM right?',
      type: 'text',
      timestamp: new Date(Date.now() - 1000 * 60 * 45),
      status: 'read',
      reactions: []
    }
  ],
  'contact-3': [
    {
      id: 'msg-8',
      senderId: 'contact-3',
      content: 'Thanks for your help yesterday!',
      type: 'text',
      timestamp: new Date(Date.now() - 1000 * 60 * 120),
      status: 'read',
      reactions: [{ emoji: '🙏', userId: 'user-1' }]
    }
  ],
  'group-1': [
    {
      id: 'msg-9',
      senderId: 'contact-1',
      content: 'Good morning everyone!',
      type: 'text',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
      status: 'read',
      reactions: []
    },
    {
      id: 'msg-10',
      senderId: 'contact-2',
      content: 'Morning! 🌞',
      type: 'text',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 1.5),
      status: 'read',
      reactions: []
    },
    {
      id: 'msg-11',
      senderId: 'user-1',
      content: 'What are the plans for the weekend?',
      type: 'text',
      timestamp: new Date(Date.now() - 1000 * 60 * 60),
      status: 'read',
      reactions: []
    }
  ]
};

export const statuses = [
  {
    id: 'status-1',
    userId: 'contact-1',
    userName: 'Alice Johnson',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alice',
    items: [
      {
        id: 'status-item-1',
        type: 'image',
        content: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 3),
        views: 15
      },
      {
        id: 'status-item-2',
        type: 'text',
        content: 'Having a great day! 🎉',
        backgroundColor: '#25D366',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
        views: 20
      }
    ],
    viewedByUser: false
  },
  {
    id: 'status-2',
    userId: 'contact-3',
    userName: 'Carol Williams',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Carol',
    items: [
      {
        id: 'status-item-3',
        type: 'image',
        content: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5),
        views: 8
      }
    ],
    viewedByUser: true
  }
];

export const calls = [
  {
    id: 'call-1',
    contactId: 'contact-1',
    contactName: 'Alice Johnson',
    contactAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alice',
    type: 'video',
    direction: 'incoming',
    status: 'completed',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 4),
    duration: 1245
  },
  {
    id: 'call-2',
    contactId: 'contact-2',
    contactName: 'Bob Smith',
    contactAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bob',
    type: 'voice',
    direction: 'outgoing',
    status: 'missed',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 8),
    duration: 0
  },
  {
    id: 'call-3',
    contactId: 'contact-3',
    contactName: 'Carol Williams',
    contactAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Carol',
    type: 'voice',
    direction: 'incoming',
    status: 'completed',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24),
    duration: 890
  }
];

export const businessCatalog = [
  {
    id: 'product-1',
    name: 'Wireless Headphones',
    price: 99.99,
    currency: 'USD',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
    description: 'Premium wireless headphones with noise cancellation',
    inStock: true
  },
  {
    id: 'product-2',
    name: 'Smart Watch',
    price: 299.99,
    currency: 'USD',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
    description: 'Latest smartwatch with health tracking',
    inStock: true
  },
  {
    id: 'product-3',
    name: 'Laptop Stand',
    price: 49.99,
    currency: 'USD',
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400',
    description: 'Ergonomic aluminum laptop stand',
    inStock: false
  }
];
