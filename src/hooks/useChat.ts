// src/hooks/useChat.ts
import { useState } from 'react';

export type MessageType = {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
};

const useChat = () => {
  const [messages, setMessages] = useState<MessageType[]>([]);

  const sendMessage = (text: string) => {
    const userMessage: MessageType = {
      id: Date.now().toString(),
      text,
      sender: 'user',
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);
    return userMessage;
  };

  const receiveMessage = (text: string) => {
    const botMessage: MessageType = {
      id: Date.now().toString(),
      text,
      sender: 'bot',
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, botMessage]);
    return botMessage;
  };

  return { messages, sendMessage, receiveMessage };
};

export default useChat;