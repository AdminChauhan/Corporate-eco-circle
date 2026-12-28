"use client";

import React from "react";
import CecChatbot from "@/components/CecChatbot";

class ChatbotErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(err: unknown) {
    console.error("CecChatbot render error:", err);
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

export default function HomeHeroChatbot() {
  return (
    <ChatbotErrorBoundary>
      <div className="fixed bottom-5 right-5 z-40" data-home-hero-chatbot="true">
        <CecChatbot />
      </div>
    </ChatbotErrorBoundary>
  );
}