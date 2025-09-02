import { useEffect, useRef } from "react";

import BotMessage from "../../../../components/messages/BotMessage";
import UserMessage from "../../../../components/messages/UserMessage";

import { useIsDesktop } from "../../../../hooks/useIsDesktop";

import { Message } from "../../../../interfaces/message";
import { WidgetConfigProps } from "../../../../interfaces/widget";

import LoaderMessage from "../../../../assets/gif/loader-message.gif";

interface Props {
  config: WidgetConfigProps;
  isOnline: boolean;
  loadingSession: boolean;
  messages: Message[];
}

const MessagesHistory = ({
  config,
  isOnline,
  loadingSession,
  messages,
}: Props) => {
  const isDesktop = useIsDesktop();

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Auto-scroll al final cuando se carga la sesión
  useEffect(() => {
    if (messages.length > 0 && messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [loadingSession]); // eslint-disable-line react-hooks/exhaustive-deps

  // Auto-scroll al final solo cuando el último mensaje es "loading_response"
  useEffect(() => {
    if (
      messages.length &&
      messages[messages.length - 1].message === "loading_response" &&
      messagesEndRef.current
    ) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  const containerStyles: React.CSSProperties = {
    height: isOnline ? (isDesktop ? "60%" : "65%") : isDesktop ? "40%" : "45%",
    overflowX: "hidden",
    overflowY: "auto",
  };

  const loaderContainerStyles: React.CSSProperties = {
    display: "flex",
    marginTop: "20px",
    width: "100%",
    justifyContent: "center",
  };

  const loaderImageStyles: React.CSSProperties = {
    width: "35px",
    height: "15px",
    marginLeft: "auto",
    marginRight: "auto",
  };

  const messagesContainerStyles: React.CSSProperties = {
    padding: "16px",
    height: "100%",
  };

  const endMarkerStyles: React.CSSProperties = {
    paddingBottom: "8px",
  };

  return (
    <div style={containerStyles}>
      {loadingSession ? (
        <div style={loaderContainerStyles}>
          <img src={LoaderMessage} alt="Loading" style={loaderImageStyles} />
        </div>
      ) : (
        <div style={messagesContainerStyles}>
          {messages.map((message, index) =>
            message.speaker === "assistant" ? (
              <BotMessage
                key={index}
                config={config}
                message={message.message}
              />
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
      )}
    </div>
  );
};

export default MessagesHistory;
