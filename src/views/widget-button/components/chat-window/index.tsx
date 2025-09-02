import Banner from "./Banner";
import CloseButton from "./CloseButton";
import Footer from "./Footer";
import InputForm from "./input-form";
import MessagesHistory from "./MessagesHistory";

import useChatWindow from "../../../../hooks/useChatWindow";
import { useIsDesktop } from "../../../../hooks/useIsDesktop";

import { WidgetConfigProps } from "../../../../interfaces/widget";

interface Props {
  config: WidgetConfigProps;
  isStorageReady: boolean;
  widgetId: string;
  setWidgetOpen: (value: boolean) => void;
}

const ChatWindow = ({
  config,
  isStorageReady,
  widgetId,
  setWidgetOpen,
}: Props) => {
  const {
    isOnline,
    messages,
    loadingSession,
    acceptPolicy,
    handleAcceptPolicy,
    handleSendMessage,
  } = useChatWindow({
    config,
    isStorageReady,
    widgetId,
  });
  const isDesktop = useIsDesktop();

  const textColor = config.text_color  || "black";

  const windowStyles: React.CSSProperties = {
    position: "absolute",
    bottom: 0,
    left:
      config.button_position === "bottom-left"
        ? isDesktop
          ? "60px"
          : 0
        : "auto",
    right:
      config.button_position === "bottom-left" ? "auto" : isDesktop ? "60px" : 0,
    backgroundColor: "#fafafa",
    color: textColor,
    borderRadius: "16px",
    boxShadow:
      "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
    width: isDesktop ? "550px" : "90vw",
    height: isDesktop ? "600px" : "80vh",
    minHeight: isDesktop ? "600px" : "auto",
    maxHeight: isDesktop ? "90vh" : "auto",
    overflowY: "auto",
    overflowX: "hidden",
  };

  return (
    <div className="animate-fade-up animate-once" style={windowStyles}>
      <CloseButton config={config} setWidgetOpen={setWidgetOpen} />
      <Banner isOnline={isOnline} config={config} />

      <MessagesHistory
        config={config}
        isOnline={isOnline}
        messages={messages}
        loadingSession={loadingSession}
      />
      <InputForm
        config={config}
        loadingSession={loadingSession}
        acceptPolicy={acceptPolicy}
        handleSendMessage={handleSendMessage}
        handleAcceptPolicy={handleAcceptPolicy}
      />
      <Footer />
    </div>
  );
};

export default ChatWindow;
