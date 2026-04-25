import { useState, useRef, useEffect } from 'react';
import { Search, Send, Phone, Video, MoreVertical, Smile, Paperclip } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Message {
  id: string;
  text: string;
  sender: 'me' | 'other';
  timestamp: Date;
}

interface Conversation {
  id: string;
  name: string;
  avatar: string;
  lastMessage: string;
  unread: number;
  messages: Message[];
}

interface MessagesProps {
  windowId: string;
}

const INITIAL_CONVERSATIONS: Conversation[] = [
  {
    id: '1',
    name: 'ALFA Team',
    avatar: 'AT',
    lastMessage: 'Welcome to ALFA OS! How are you liking it?',
    unread: 2,
    messages: [
      { id: '1', text: 'Welcome to ALFA OS!', sender: 'other', timestamp: new Date(Date.now() - 3600000) },
      { id: '2', text: 'Thank you! Excited to try it out.', sender: 'me', timestamp: new Date(Date.now() - 3500000) },
      { id: '3', text: 'Let us know if you need any help getting started.', sender: 'other', timestamp: new Date(Date.now() - 3400000) },
      { id: '4', text: 'Will do! The interface looks amazing.', sender: 'me', timestamp: new Date(Date.now() - 3300000) },
      { id: '5', text: 'Welcome to ALFA OS! How are you liking it?', sender: 'other', timestamp: new Date(Date.now() - 300000) },
    ],
  },
  {
    id: '2',
    name: 'Support',
    avatar: 'S',
    lastMessage: 'Your ticket has been resolved.',
    unread: 0,
    messages: [
      { id: '1', text: 'I have a question about file storage.', sender: 'me', timestamp: new Date(Date.now() - 86400000) },
      { id: '2', text: "We're here to help! What would you like to know?", sender: 'other', timestamp: new Date(Date.now() - 86000000) },
      { id: '3', text: 'Your ticket has been resolved.', sender: 'other', timestamp: new Date(Date.now() - 43200000) },
    ],
  },
  {
    id: '3',
    name: 'Dev Community',
    avatar: 'DC',
    lastMessage: 'Check out the new API docs!',
    unread: 1,
    messages: [
      { id: '1', text: 'Hey everyone! New update is live.', sender: 'other', timestamp: new Date(Date.now() - 7200000) },
      { id: '2', text: 'Check out the new API docs!', sender: 'other', timestamp: new Date(Date.now() - 7100000) },
    ],
  },
];

export default function Messages({}: MessagesProps) {
  const [conversations, setConversations] = useState<Conversation[]>(INITIAL_CONVERSATIONS);
  const [activeConversation, setActiveConversation] = useState<string>('1');
  const [inputMessage, setInputMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  const conversation = conversations.find(c => c.id === activeConversation);

  const filteredConversations = searchQuery
    ? conversations.filter(c => c.name.toLowerCase().includes(searchQuery.toLowerCase()))
    : conversations;

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [conversation?.messages]);

  const sendMessage = () => {
    if (!inputMessage.trim() || !activeConversation) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      text: inputMessage,
      sender: 'me',
      timestamp: new Date(),
    };

    setConversations(conversations.map(c =>
      c.id === activeConversation
        ? { ...c, messages: [...c.messages, newMessage], lastMessage: inputMessage }
        : c
    ));
    setInputMessage('');
  };

  const formatTime = (date: Date) => {
    return new Date(date).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
  };

  return (
    <div className="h-full flex">
      {/* Sidebar */}
      <div className="w-64 border-r border-white/5 bg-[#1a1a1a]/30 flex flex-col">
        <div className="p-3">
          <h2 className="text-lg font-semibold mb-3">Messages</h2>
          <div className="relative">
            <Search className="w-4 h-4 absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-600" />
            <input
              type="text"
              placeholder="Search messages..."
              className="w-full bg-white/5 rounded-lg pl-8 pr-3 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500 placeholder:text-gray-600"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="flex-1 overflow-auto custom-scrollbar">
          {filteredConversations.map((conv) => (
            <button
              key={conv.id}
              className={`w-full text-left p-3 flex items-start gap-3 transition-colors border-b border-white/5 ${
                activeConversation === conv.id ? 'bg-blue-500/10' : 'hover:bg-white/5'
              }`}
              onClick={() => {
                setActiveConversation(conv.id);
                setConversations(conversations.map(c =>
                  c.id === conv.id ? { ...c, unread: 0 } : c
                ));
              }}
            >
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center text-xs font-bold flex-shrink-0">
                {conv.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium truncate">{conv.name}</span>
                  {conv.unread > 0 && (
                    <span className="w-5 h-5 rounded-full bg-blue-500 text-[10px] flex items-center justify-center flex-shrink-0">
                      {conv.unread}
                    </span>
                  )}
                </div>
                <p className="text-xs text-gray-500 truncate mt-0.5">{conv.lastMessage}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col">
        {conversation ? (
          <>
            {/* Chat Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/5">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center text-xs font-bold">
                  {conversation.avatar}
                </div>
                <div>
                  <p className="text-sm font-medium">{conversation.name}</p>
                  <p className="text-xs text-gray-500">Online</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-2 rounded hover:bg-white/10 transition-colors">
                  <Phone className="w-4 h-4 text-gray-400" />
                </button>
                <button className="p-2 rounded hover:bg-white/10 transition-colors">
                  <Video className="w-4 h-4 text-gray-400" />
                </button>
                <button className="p-2 rounded hover:bg-white/10 transition-colors">
                  <MoreVertical className="w-4 h-4 text-gray-400" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-auto custom-scrollbar p-4 space-y-3">
              <AnimatePresence>
                {conversation.messages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-[70%] px-3 py-2 rounded-2xl ${
                      msg.sender === 'me'
                        ? 'bg-blue-500 text-white rounded-br-md'
                        : 'bg-white/10 text-gray-200 rounded-bl-md'
                    }`}>
                      <p className="text-sm">{msg.text}</p>
                      <p className={`text-[10px] mt-1 ${msg.sender === 'me' ? 'text-blue-200' : 'text-gray-500'}`}>
                        {formatTime(msg.timestamp)}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Input */}
            <div className="px-4 py-3 border-t border-white/5">
              <div className="flex items-center gap-2 bg-white/5 rounded-full px-4 py-2">
                <button className="text-gray-500 hover:text-white transition-colors">
                  <Paperclip className="w-4 h-4" />
                </button>
                <input
                  type="text"
                  className="flex-1 bg-transparent outline-none text-sm placeholder:text-gray-600"
                  placeholder="Type a message..."
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                />
                <button className="text-gray-500 hover:text-white transition-colors">
                  <Smile className="w-4 h-4" />
                </button>
                <button
                  className="p-1.5 rounded-full bg-blue-500 hover:bg-blue-600 transition-colors"
                  onClick={sendMessage}
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="h-full flex items-center justify-center text-gray-500">
            <p>Select a conversation to start messaging</p>
          </div>
        )}
      </div>
    </div>
  );
}
