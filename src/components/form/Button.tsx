import { useState } from "react";

import { useIsDesktop } from "../../hooks/useIsDesktop";

import { WidgetConfigProps } from "../../interfaces/widget";

interface Props {
  className?: string;
  config: WidgetConfigProps;
  label: string;
  onClick: () => void;
}

const Button = ({ config, label, onClick }: Props) => {
  const [hover, setHover] = useState(false);
  const isDesktop = useIsDesktop();

  const primaryColor = config.base_color || "#17b5a8";

  // Convert hex color to rgba for hover state
  const backgroundColor = `rgba(${parseInt(
    primaryColor.slice(1, 3),
    16
  )}, ${parseInt(primaryColor.slice(3, 5), 16)}, ${parseInt(
    primaryColor.slice(5, 7),
    16
  )}, 0.4)`;

  const buttonStyles: React.CSSProperties = {
    display: "block",
    cursor: "pointer",
    color: "white",
    padding: "12px", // p-3
    width: "100%",
    textAlign: "center",
    borderRadius: "16px", // rounded-2xl
    fontSize: isDesktop ? "14px" : "12px", // text-xs -> 12px, text-base -> 14px
    backgroundColor: hover ? backgroundColor : "transparent",
    transition: "background-color 0.3s ease",
    border: "1px solid #9C9C9C",
  };

  return (
    <button
      style={buttonStyles}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onClick={onClick}
    >
      {label}
    </button>
  );
};

export default Button;
