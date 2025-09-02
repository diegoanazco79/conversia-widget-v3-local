import { useEffect, useMemo, useState } from "react";

import { useIsDesktop } from "../../hooks/useIsDesktop";

import { WidgetConfigProps } from "../../interfaces/widget";

interface Props {
  config: WidgetConfigProps;
  shape: "square" | "rounded";
  isOnline?: boolean;
}

const Avatar = ({ config, shape, isOnline = false }: Props) => {
  const isDesktop = useIsDesktop();

  const displayMode = config.display_mode || "button";
  const primaryColor = config.base_color || "#17b5a8";
  const position = config.button_position || "bottom-right";
  const agents = useMemo(() => config.agents || [], [config.agents]);

  const buttonAnimation =
    position === "bottom-right" ? "animate-fade-right" : "animate-fade-left";

  const [currentAgentIndex, setCurrentAgentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(true);

  useEffect(() => {
    if (agents.length > 1) {
      const interval = setInterval(() => {
        setIsAnimating(true);
        setTimeout(() => setIsAnimating(false), 1000);
        setCurrentAgentIndex((prev) => (prev + 1) % agents.length);
      }, 5000);

      return () => clearInterval(interval);
    }
  }, [agents]);

  const containerStyles: React.CSSProperties = {
    position: "relative",
    width: "100%",
    height: "100%",
  };

  const imageBaseStyles: React.CSSProperties = {
    width: "100%",
    height: "100%",
    border: `2px solid ${primaryColor}`,
    borderRadius: shape === "rounded" ? "50%" : "24px", // rounded-full o rounded-3xl
  };

  const statusIndicatorStyles: React.CSSProperties = {
    position: "absolute",
    bottom: isDesktop ? "8px" : "4px", // sm:bottom-2 o bottom-1
    right: isDesktop ? "8px" : "4px", // sm:right-2 o right-1
    width: isDesktop ? "20px" : "16px",
    height: isDesktop ? "20px" : "16px",
    backgroundColor: "#53aa3d",
    borderRadius: "50%", // rounded-full
    border: "2px solid #53aa3d",
  };

  return (
    <div style={containerStyles}>
      <img
        src={agents[currentAgentIndex]?.image_url}
        alt={`${agents[currentAgentIndex]?.name}-avatar`}
        loading="lazy"
        style={imageBaseStyles}
        className={`${
          isAnimating
            ? displayMode === "full"
              ? "animate-fade-left"
              : buttonAnimation
            : ""
        }`}
        decoding="async"
      />
      {isOnline && (
        <div
          style={statusIndicatorStyles}
          className={`${
            isAnimating
              ? displayMode === "full"
                ? "animate-fade-left"
                : buttonAnimation
              : ""
          }`}
        />
      )}
    </div>
  );
};

export default Avatar;
