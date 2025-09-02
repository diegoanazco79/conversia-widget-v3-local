import { useEffect, useRef } from "react";

import BotMessage from "../../../components/messages/BotMessage";
import Input from "../../../components/form/Input";
import UserMessage from "../../../components/messages/UserMessage";

import { useIsDesktop } from "../../../hooks/useIsDesktop";

import { Message } from "../../../interfaces/message";
import { WidgetConfigProps } from "../../../interfaces/widget";

interface Props {
  config: WidgetConfigProps;
  messages: Message[];
  loadingSession: boolean;
  handleSendMessage: (message: string) => void;
}

const ChatHistory = ({
  config,
  messages,
  loadingSession,
  handleSendMessage,
}: Props) => {
  const isDesktop = useIsDesktop();

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const textColor = config.text_color  || "black";

  // Auto-scroll al final cada vez que cambien los mensajes
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  const containerStyles: React.CSSProperties = {
    color: textColor,
    padding: "12px",
    height: "100%",
  };

  const messagesContainerStyles: React.CSSProperties = {
    height: "60vh",
    overflowX: "hidden",
    overflowY: "auto",
    paddingLeft: isDesktop ? "16px" : "0px",
    paddingRight: isDesktop ? "16px" : "0px",
    paddingBottom: isDesktop ? "16px" : "0px",
  };

  const endMarkerStyles: React.CSSProperties = {
    paddingBottom: "8px",
  };

  return (
    <div style={containerStyles}>
      <div style={messagesContainerStyles}>
        {messages.map((message, index) =>
          message.speaker === "assistant" ? (
            <BotMessage key={index} config={config} message={message.message} />
          ) : (
            <UserMessage
              key={index}
              index={index}
              config={config}
              allMessages={messages}
              message={message.message}
            />
          )
        )}
        <div ref={messagesEndRef} style={endMarkerStyles} />
      </div>
      <Input
        config={config}
        disabled={loadingSession}
        handleSendMessage={handleSendMessage}
      />
    </div>
  );
};

export default ChatHistory;
