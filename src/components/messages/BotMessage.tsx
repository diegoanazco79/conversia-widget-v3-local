/* eslint-disable @typescript-eslint/no-explicit-any */
import ReactMarkdown from "react-markdown";

import LoadingMessage from "./LoadingMessage";

import { WidgetConfigProps } from "../../interfaces/widget";
import { useIsDesktop } from "../../hooks/useIsDesktop";

interface Props {
  config: WidgetConfigProps;
  message: string;
}

const BotMessage = ({ config, message }: Props) => {
  const isDesktop = useIsDesktop();

  const showAgentPhoto = config.show_agent_photo;
  const chatBubbleColor = config.chat_bubble_color || "#f5f8fa";
  const agents = config.agents || [];

  const containerStyles: React.CSSProperties = {
    display: "flex",
    alignItems: "flex-start",
    gap: "8px",
    marginTop: isDesktop ? "16px" : "8px",
    marginBottom: isDesktop ? "16px" : "8px",
    width: "100%",
    justifyContent: "flex-start",
    color: "black",
    paddingBottom: "20px", // for last:pb-5
  };

  const photoContainerStyles: React.CSSProperties = {
    display: "block",
    width: "28px",
    height: "28px",
    borderRadius: "50%", // rounded-full
    border: `2px solid ${chatBubbleColor}`,
    overflow: "hidden",
    flexShrink: 0,
  };

  const photoStyles: React.CSSProperties = {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    objectPosition: "center",
  };

  const contentContainerStyles: React.CSSProperties = {
    display: "flex",
    flexDirection: "column",
    width: "100%",
  };

  const nameStyles: React.CSSProperties = {
    fontSize: "12px",
    textAlign: "left",
    color: "#8c979d",
  };

  const messageContainerStyles: React.CSSProperties = {
    boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.05)", // shadow-sm
    borderRadius: "12px", // rounded-xl
    padding: "12px", // p-3
    width: "fit-content",
    maxWidth: "80%",
    marginRight: "auto",
    backgroundColor: "white",
  };

  const linkStyles: React.CSSProperties = {
    color: "#007bff",
    textDecoration: "underline",
    cursor: "pointer",
  };

  // Custom components for ReactMarkdown
  const markdownComponents = {
    a: ({ href, children, ...props }: any) => (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        style={linkStyles}
        {...props}
      >
        {children}
      </a>
    ),
    p: ({ children }: any) => (
      <p style={{ margin: 0, lineHeight: "1.5" }}>{children}</p>
    ),
  };

  return (
    <div style={containerStyles}>
      {showAgentPhoto && (
        <div style={photoContainerStyles}>
          <img
            src={agents[0]?.image_url}
            alt={`${agents[0]?.name}-avatar`}
            style={photoStyles}
          />
        </div>
      )}
      <div style={contentContainerStyles}>
        <span style={nameStyles}>{agents[0]?.name}</span>

        {message === "loading_response" ? (
          <LoadingMessage />
        ) : (
          <div style={messageContainerStyles}>
            <ReactMarkdown
              className={
                isDesktop ? "react-markdown-desktop" : "react-markdown-mobile"
              }
              components={markdownComponents}
            >
              {message}
            </ReactMarkdown>
          </div>
        )}
      </div>
    </div>
  );
};

export default BotMessage;
