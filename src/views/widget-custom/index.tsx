import Banner from "./components/Banner";
import Footer from "./components/Footer";
import InputForm from "./components/input-form";
import MessagesHistory from "./components/MessagesHistory";

import useChatWindow from "../../hooks/useChatWindow";

import { WidgetConfigProps } from "../../interfaces/widget";

interface Props {
  config: WidgetConfigProps;
  isStorageReady: boolean;
  widgetId: string;
}

const WidgetCustom = ({ config, isStorageReady, widgetId }: Props) => {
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

  const textColor = config.text_color  || "black";

  const windowStyles: React.CSSProperties = {
    backgroundColor: "#fafafa",
    color: textColor,
    borderRadius: "16px",
    boxShadow:
      "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
    width: "100%",
    height: "100%",
    maxHeight: "100%",
    overflowY: "auto",
    overflowX: "hidden",
    display: "flex",
    flexDirection: "column",
  };

  return (
    <div style={windowStyles}>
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

export default WidgetCustom;
