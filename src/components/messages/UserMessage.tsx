import ReactMarkdown from "react-markdown";

import { Message } from "../../interfaces/message";
import { WidgetConfigProps } from "../../interfaces/widget";
import { useIsDesktop } from "../../hooks/useIsDesktop";

interface Props {
  index: number;
  config: WidgetConfigProps;
  allMessages: Message[];
  message: string;
}

const UserMessage = ({ index, config, allMessages, message }: Props) => {
  const isDesktop = useIsDesktop();

  const prevMessage = allMessages[index - 1];
  const chatBubbleColor = config.chat_bubble_color || "#a2fff7";

  const containerStyles: React.CSSProperties = {
    display: "flex",
    alignItems: "flex-start",
    gap: "8px",
    marginTop: isDesktop ? "16px" : "8px",
    marginBottom: isDesktop ? "16px" : "8px",
    width: "100%",
    justifyContent: "flex-end",
    paddingBottom: "20px", // for last:pb-5
  };

  const contentContainerStyles: React.CSSProperties = {
    display: "flex",
    flexDirection: "column",
    width: "100%",
  };

  const nameStyles: React.CSSProperties = {
    fontSize: "12px",
    textAlign: "right",
    color: "#8c979d",
  };

  const messageContainerStyles: React.CSSProperties = {
    boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.05)", // shadow-sm
    borderRadius: "12px", // rounded-xl
    padding: "12px", // p-3
    width: "fit-content",
    maxWidth: "80%",
    marginLeft: "auto",
    backgroundColor: chatBubbleColor,
  };

  // const markdownStyles: React.CSSProperties = {
  //   fontSize: isDesktop ? "14px" : "12px", // text-xs sm:text-sm
  // };

  return (
    <div style={containerStyles}>
      <div style={contentContainerStyles}>
        {prevMessage?.speaker !== "user" && <span style={nameStyles}>Tú</span>}

        <div style={messageContainerStyles}>
          <ReactMarkdown
            className={
              isDesktop ? "react-markdown-desktop" : "react-markdown-mobile"
            }
          >
            {message}
          </ReactMarkdown>
        </div>
      </div>
    </div>
  );
};

export default UserMessage;
