import { useState } from "react";

import ChatButton from "./components/chat-button";
import ChatWindow from "./components/chat-window";

import { WidgetConfigProps } from "../../interfaces/widget";

interface Props {
  config: WidgetConfigProps;
  isStorageReady: boolean;
  widgetId: string;
}

const Widget = ({ config, isStorageReady, widgetId }: Props) => {
  const [widgetOpen, setWidgetOpen] = useState(false);

  // Estilos para reemplazar la clase "relative"
  const containerStyles: React.CSSProperties = {
    position: "relative",
  };

  return (
    <div style={containerStyles}>
      {widgetOpen && (
        <ChatWindow
          config={config}
          isStorageReady={isStorageReady}
          setWidgetOpen={setWidgetOpen}
          widgetId={widgetId}
        />
      )}
      <ChatButton
        widgetOpen={widgetOpen}
        config={config}
        setWidgetOpen={setWidgetOpen}
      />
    </div>
  );
};

export default Widget;
