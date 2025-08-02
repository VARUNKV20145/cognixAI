import { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import ChatInput from './components/ChatInput';
import Message from './components/Message';
import { generateResponse } from './services/gemini';

type MessageType = {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: string;
};

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [messages, setMessages] = useState<MessageType[]>(() => {
    const saved = localStorage.getItem('cognix-messages');
    return saved ? JSON.parse(saved) : [
      {
        id: '1',
        text: 'Hello! I am Cognix, your AI assistant powered by Gemini. How can I help you today?',
        sender: 'bot',
        timestamp: new Date().toISOString(),
      },
    ];
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem('cognix-messages', JSON.stringify(messages));
  }, [messages]);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleSendMessage = async (message: string) => {
    if (!message.trim()) return;

    setError(null);
    const userMessage: MessageType = {
      id: Date.now().toString(),
      text: message,
      sender: 'user',
      timestamp: new Date().toISOString(),
    };
    
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const response = await generateResponse(message);
      
      const botMessage: MessageType = {
        id: (Date.now() + 1).toString(),
        text: response,
        sender: 'bot',
        timestamp: new Date().toISOString(),
      };
      
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error('API Error:', error);
      setError('Failed to get response. Please try again.');
      
      const errorMessage: MessageType = {
        id: (Date.now() + 1).toString(),
        text: 'Sorry, I encountered an error processing your request.',
        sender: 'bot',
        timestamp: new Date().toISOString(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const startNewChat = () => {
    setMessages([
      {
        id: '1',
        text: 'Hello! I am Cognix, your AI assistant powered by Gemini. How can I help you today?',
        sender: 'bot',
        timestamp: new Date().toISOString(),
      },
    ]);
    setSidebarOpen(false);
    setError(null);
  };

  return (
    <div className="flex h-screen bg-gradient-to-br from-gray-50 to-gray-100 text-gray-800 font-sans">
      <Sidebar 
        isOpen={sidebarOpen} 
        toggleSidebar={toggleSidebar} 
        messages={messages}
        startNewChat={startNewChat}
      />
      
      <div className="flex flex-col flex-1 overflow-hidden">
        {/* Header with subtle shadow */}
        <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200/50 shadow-sm py-4 px-6 flex items-center justify-between sticky top-0 z-10">
          <button
            onClick={toggleSidebar}
            className="md:hidden text-gray-500 hover:text-indigo-600 transition-colors"
            aria-label="Toggle sidebar"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
          <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Cognix
          </h1>
          <div className="w-6"></div>
        </header>

        {/* Enhanced Chat area */}
        <main className="flex-1 overflow-y-auto p-4 bg-gradient-to-b from-white/80 to-gray-50/50">
          <div className="max-w-3xl mx-auto space-y-4">
            {messages.map((message, index) => (
              <div 
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-[85%] lg:max-w-[80%] relative group ${index === messages.length - 1 && message.sender === 'bot' ? 'animate-fade-in' : ''}`}>
                  <div className={`relative rounded-2xl px-4 py-3 shadow-sm ${
                    message.sender === 'user' 
                      ? 'bg-indigo-600 text-white rounded-br-none'
                      : 'bg-white border border-gray-200 rounded-bl-none shadow-xs'
                  }`}>
                    {/* Message content with markdown support */}
                    <div className={`prose prose-sm max-w-none ${
                      message.sender === 'user' ? 'text-white' : 'text-gray-700'
                    }`}>
                      {message.text.split('\n').map((paragraph, i) => (
                        <p key={i} className="mb-2 last:mb-0">{paragraph}</p>
                      ))}
                    </div>
                    
                    {/* Timestamp */}
                    <div className={`text-xs mt-1 text-right ${
                      message.sender === 'user' ? 'text-indigo-200' : 'text-gray-400'
                    }`}>
                      {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                    
                    {/* Decorative elements */}
                    {message.sender === 'bot' && (
                      <>
                        <div className="absolute -left-1 bottom-0 w-3 h-3 bg-white border-l border-b border-gray-200 transform -rotate-45 origin-bottom-right"></div>
                        <div className="absolute -left-8 top-3 w-6 h-6 rounded-full bg-indigo-100 flex items-center justify-center">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-indigo-600" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-6-3a2 2 0 11-4 0 2 2 0 014 0zm-2 4a5 5 0 00-4.546 2.916A5.986 5.986 0 0010 16a5.986 5.986 0 004.546-2.084A5 5 0 0010 11z" clipRule="evenodd" />
                          </svg>
                        </div>
                      </>
                    )}
                    
                    {message.sender === 'user' && (
                      <div className="absolute -right-1 bottom-0 w-3 h-3 bg-indigo-600 transform -rotate-45 origin-bottom-left"></div>
                    )}
                  </div>
                </div>
              </div>
            ))}
            
            {isLoading && (
              <div className="flex justify-start">
                <div className="max-w-[85%] lg:max-w-[80%] relative">
                  <div className="bg-white border border-gray-200 rounded-2xl rounded-bl-none px-4 py-3 shadow-xs">
                    <div className="flex space-x-2 items-center">
                      <div className="w-2.5 h-2.5 rounded-full bg-indigo-400 animate-pulse" style={{ animationDelay: '0ms' }}></div>
                      <div className="w-2.5 h-2.5 rounded-full bg-indigo-500 animate-pulse" style={{ animationDelay: '150ms' }}></div>
                      <div className="w-2.5 h-2.5 rounded-full bg-indigo-600 animate-pulse" style={{ animationDelay: '300ms' }}></div>
                    </div>
                  </div>
                  <div className="absolute -left-1 bottom-0 w-3 h-3 bg-white border-l border-b border-gray-200 transform -rotate-45 origin-bottom-right"></div>
                  <div className="absolute -left-8 top-3 w-6 h-6 rounded-full bg-indigo-100 flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-indigo-600" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-6-3a2 2 0 11-4 0 2 2 0 014 0zm-2 4a5 5 0 00-4.546 2.916A5.986 5.986 0 0010 16a5.986 5.986 0 004.546-2.084A5 5 0 0010 11z" clipRule="evenodd" />
                    </svg>
                  </div>
                </div>
              </div>
            )}
          </div>
        </main>

        {/* Error message */}
        {error && (
          <div className="bg-red-50 text-red-600 px-4 py-2 text-center text-sm animate-fade-in">
            <div className="max-w-3xl mx-auto flex items-center justify-center space-x-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              <span>{error}</span>
            </div>
          </div>
        )}

        {/* Input area */}
        <div className="bg-white/80 border-t border-gray-200/50 backdrop-blur-sm p-4 sticky bottom-0">
          <div className="max-w-3xl mx-auto">
            <ChatInput
              onSendMessage={handleSendMessage}
              disabled={isLoading}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;