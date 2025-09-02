import WidgetButton from "./views/widget-button";
import WidgetCustom from "./views/widget-custom";
import WidgetFullPage from "./views/widget-fullpage";

import useWidget from "./hooks/useWidget";
import { useIsDesktop } from "./hooks/useIsDesktop";

import { WidgetConfigProps } from "./interfaces/widget";

import "./App.css";

interface Props {
  widgetId: string;
  orgUnitId: string;
  config: WidgetConfigProps;
}

function App({ widgetId, orgUnitId, config }: Props) {
  const displayMode = config.display_mode;
  const isDesktop = useIsDesktop();

  const { isStorageReady } = useWidget({
    widgetId,
    orgUnitId,
  });

  // Get position styles based on config and screen size
  const getPositionStyles = (): React.CSSProperties => {
    const styles: React.CSSProperties = {
      position: "fixed",
      zIndex: 9999,
    };

    if (config.button_position === "bottom-left") {
      styles.left = isDesktop ? "40px" : "20px";
    } else {
      styles.right = isDesktop ? "40px" : "20px";
    }

    styles.bottom = isDesktop ? "40px" : "20px";

    return styles;
  };

  return (
    <div id="conversia-app">
      {displayMode === "button" && (
        <div id="conversia-widget" style={getPositionStyles()}>
          <WidgetButton
            config={config}
            isStorageReady={isStorageReady}
            widgetId={widgetId}
          />
        </div>
      )}
      {displayMode === "full" && (
        <div id="conversia-full">
          <WidgetFullPage
            config={config}
            isStorageReady={isStorageReady}
            widgetId={widgetId}
          />
        </div>
      )}
      {displayMode === "custom" && (
        <div
          id="conversia-custom-div"
          style={{
            height: "100%",
            maxHeight: `${config.custom_div_max_height || "100%"}`,
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <WidgetCustom
            config={config}
            isStorageReady={isStorageReady}
            widgetId={widgetId}
          />
        </div>
      )}
    </div>
  );
}

export default App;
