import { useEffect, useState } from "react";
import { WidgetConfigProps } from "../../../../../interfaces/widget";
import CloseIcon from "../../../../../assets/icons/CloseIcon";
import { useIsDesktop } from "../../../../../hooks/useIsDesktop";

interface Props {
  widgetOpen: boolean;
  config: WidgetConfigProps;
  setWidgetOpen: (value: boolean) => void;
}

const Tooltip = ({ widgetOpen, config, setWidgetOpen }: Props) => {
  const isDesktop = useIsDesktop();

  const primaryColor = config.base_color || "#17b5a8";
  const position = config.button_position || "bottom-right";

  const tooltipAnimation =
    position === "bottom-right" ? "animate-fade-left" : "animate-fade-right";

  const handAnimation =
    position === "bottom-right" ? "animate-fade-right" : "animate-fade-left";

  const [tooltipOpen, setTooltipOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setTooltipOpen(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  // Styles for tooltip container
  const tooltipContainerStyles: React.CSSProperties = {
    position: "absolute",
    borderRadius: "12px",
    width: "240px",
    top: "-20px",
    zIndex: 100,
    padding: "8px",
    boxShadow:
      "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
    backgroundColor: "#FFFFFF",
    ...(position === "bottom-right"
      ? { right: isDesktop ? "120px" : "80px" }
      : { left: isDesktop ? "120px" : "80px" }),
  };

  // Styles for close button
  const closeButtonStyles: React.CSSProperties = {
    position: "absolute",
    top: "-4px",
    left: "230px",
    backgroundColor: "black",
    borderRadius: "50%",
    width: "20px",
    height: "20px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
  };

  // Styles for text
  const textStyles: React.CSSProperties = {
    fontSize: isDesktop ? "14px" : "12px",
    fontWeight: "normal",
    color: "black",
  };

  // Styles for hand button
  const handButtonStyles: React.CSSProperties = {
    cursor: "pointer",
    position: "absolute",
    borderRadius: "12px",
    width: isDesktop ? "48px" : "40px",
    height: isDesktop ? "48px" : "40px",
    top: "-20px",
    zIndex: 100,
    ...(position === "bottom-right"
      ? { right: isDesktop ? "120px" : "80px" }
      : { left: isDesktop ? "120px" : "80px" }),
  };

  // Styles for inner div
  const innerDivStyles: React.CSSProperties = {
    backgroundColor: primaryColor,
    borderRadius: "12px",
    height: isDesktop ? "48px" : "40px",
    padding: "8px",
    boxShadow:
      "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
  };

  // Styles for emoji container
  const emojiContainerStyles: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    height: "100%",
  };

  // Styles for emoji
  const emojiStyles: React.CSSProperties = {
    fontSize: isDesktop ? "24px" : "18px",
    textAlign: "center",
  };

  return (
    <div>
      {!widgetOpen && (
        <>
          {tooltipOpen ? (
            <div
              style={tooltipContainerStyles}
              className={`${tooltipAnimation} animate-once`}
            >
              <button
                style={closeButtonStyles}
                onClick={() => setTooltipOpen(false)}
              >
                <CloseIcon
                  color="#FFFFFF"
                  width="7px"
                  height="7px"
                  strokeWidth="4"
                />
              </button>
              <p style={textStyles}>{config.welcome_message || "Hola 👋🏻."}</p>
            </div>
          ) : (
            <button
              style={handButtonStyles}
              className={`${handAnimation}`}
              onClick={() => setWidgetOpen(true)}
            >
              <div style={innerDivStyles}>
                <div style={emojiContainerStyles}>
                  <span
                    style={emojiStyles}
                    className="animate-wiggle-more animate-duration-500 animate-infinite"
                  >
                    👋🏻
                  </span>
                </div>
              </div>
            </button>
          )}
        </>
      )}
    </div>
  );
};

export default Tooltip;
