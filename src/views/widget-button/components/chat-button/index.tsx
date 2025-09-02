import React from "react";

import Avatar from "../../../../components/avatar/Avatar";
import Tooltip from "./components/Tooltip";

import { useIsDesktop } from "../../../../hooks/useIsDesktop";

import { WidgetConfigProps } from "../../../../interfaces/widget";
import ChatIcon from "../../../../assets/icons/ChatIcon";
import CloseIcon from "../../../../assets/icons/CloseIcon";

interface Props {
  widgetOpen: boolean;
  config: WidgetConfigProps;
  setWidgetOpen: (value: boolean) => void;
}

const ChatButton = ({ widgetOpen, config, setWidgetOpen }: Props) => {
  const isDesktop = useIsDesktop();

  const primaryColor = config.base_color || "#17b5a8";

  const containerStyles: React.CSSProperties = {};

  const flexColumnStyles: React.CSSProperties = {
    display: "flex",
    flexDirection: "column",
    gap: "20px", // gap-y-5
    alignItems: "center",
  };

  const chatIconContainerStyles: React.CSSProperties = {
    display: isDesktop ? "flex" : "none", // hidden sm:flex
    width: "44px",
    height: "44px",
    borderRadius: "12px", // rounded-xl
    boxShadow:
      "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)", // shadow-lg
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: primaryColor,
  };

  const buttonStyles: React.CSSProperties = {
    display: widgetOpen && !isDesktop ? "none" : "flex", // hidden sm:flex o flex
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    transform: "scale(1)", // Para la animación hover
    transition: "transform 0.2s", // transition-transform duration-200
    boxShadow:
      "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)", // shadow-lg
    borderRadius: widgetOpen ? "12px" : "24px", // rounded-xl o rounded-3xl
    backgroundColor: widgetOpen ? primaryColor : "transparent",
    width: widgetOpen
      ? "36px" // w-[36px]
      : isDesktop
      ? "148px" // sm:w-[148px]
      : "100px", // w-[100px]
    height: widgetOpen
      ? "36px" // h-[36px]
      : isDesktop
      ? "148px" // sm:h-[148px]
      : "100px", // h-[100px]
  };

  // Para simular hover:scale-105
  const handleMouseEnter = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.currentTarget.style.transform = "scale(1.05)";
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.currentTarget.style.transform = "scale(1)";
  };

  return (
    <div style={containerStyles}>
      <Tooltip
        widgetOpen={widgetOpen}
        config={config}
        setWidgetOpen={setWidgetOpen}
      />

      <div style={flexColumnStyles}>
        {widgetOpen && (
          <div style={chatIconContainerStyles}>
            <ChatIcon />
          </div>
        )}

        <button
          style={buttonStyles}
          onClick={() => setWidgetOpen(!widgetOpen)}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          {widgetOpen ? (
            <CloseIcon
              color="#FFFFFF"
              width="15px"
              height="15px"
              strokeWidth="3"
            />
          ) : (
            <Avatar config={config} shape="square" />
          )}
        </button>
      </div>
    </div>
  );
};

export default React.memo(ChatButton);
