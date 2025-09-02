import Banner from "./components/Banner";
import ChatHistory from "./components/ChatHistory";
import Input from "../../components/form/Input";
import TopQuestions from "./components/TopQuestions";

import useChatWindow from "../../hooks/useChatWindow";

import { WidgetConfigProps } from "../../interfaces/widget";

interface Props {
  config: WidgetConfigProps;
  isStorageReady: boolean;
  widgetId: string;
}

const WidgetFullPage = ({ config, isStorageReady, widgetId }: Props) => {
  const topQuestions = config.top_questions || [];
  const backgroundImgUrl = config.background_img_url || "";

  const { messages, loadingSession, handleSendMessage } = useChatWindow({
    config,
    isStorageReady,
    widgetId,
  });

  // Estilos para el fondo con imagen - using relative positioning instead of fixed
  const backgroundStyles: React.CSSProperties = {
    position: "absolute", // Changed from fixed to absolute
    inset: 0,
    zIndex: -100, // Keep it behind content but don't use too low value
    width: "100%",
    height: "100%",
    backgroundImage: `url(${backgroundImgUrl})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  };

  // Estilos para el contenedor principal - make it relative positioned to contain the background
  const mainContainerStyles: React.CSSProperties = {
    position: "relative", // Add this to contain the absolute positioned background
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    height: "100%",
    padding: "20px",
    overflow: "hidden", // Prevent content from spilling out
  };

  // Estilos para el contenedor del widget
  const widgetContainerStyles: React.CSSProperties = {
    position: "relative", // Make it relative to stack properly
    maxWidth: "768px",
    width: "100%",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1, // Keep it above background
  };

  // Estilos para el contenedor de contenido
  const contentContainerStyles: React.CSSProperties = {
    width: "100%",
    position: "relative", // For proper stacking
  };

  return (
    <div style={mainContainerStyles} id="conversia-fullpage-container">
      <div style={backgroundStyles} />
      <div style={widgetContainerStyles}>
        {messages.length > 1 ? (
          <div style={contentContainerStyles}>
            <Banner
              config={config}
              showLabels={false}
              handleSendMessage={handleSendMessage}
            />
            <ChatHistory
              config={config}
              messages={messages}
              loadingSession={loadingSession}
              handleSendMessage={handleSendMessage}
            />
          </div>
        ) : (
          <div style={contentContainerStyles}>
            <Banner config={config} showLabels={true} />
            <Input
              config={config}
              disabled={loadingSession}
              handleSendMessage={handleSendMessage}
            />
            {topQuestions.length > 0 && (
              <TopQuestions
                config={config}
                handleSendMessage={handleSendMessage}
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default WidgetFullPage;
