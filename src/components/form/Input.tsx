import { useState } from "react";

import { useIsDesktop } from "../../hooks/useIsDesktop";

import { WidgetConfigProps } from "../../interfaces/widget";
import SendIcon from "../../assets/icons/SendIcon";

interface Props {
  config: WidgetConfigProps;
  disabled?: boolean;
  handleSendMessage: (message: string) => void;
}

const Input = ({ config, disabled, handleSendMessage }: Props) => {
  const isDesktop = useIsDesktop();

  const primaryColor = config.base_color || "#17b5a8";
  const [message, setMessage] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  /**
   * Handle key press event to send message when user press Enter key
   * @param event Keyboard event
   */
  const handleKeyPress = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      handleSendMessage(message);
      setMessage("");
    }
  };

  /**
   * Handle click event to send message
   */
  const handleClick = () => {
    handleSendMessage(message);
    setMessage("");
  };

  const containerStyles: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    width: "100%",
    height: "56px",
  };

  const inputWrapperStyles: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    width: "100%",
    height: "100%",
    backgroundColor: "#FFFFFF",
    borderRadius: "8px",
    border: isFocused ? "1px solid #d1d5db" : "1px solid transparent",
    padding: "0 12px 0 16px",
    gap: "8px",
  };

  const textareaStyles: React.CSSProperties = {
    flex: "1",
    height: "100%",
    fontSize: "16px", // Usar 16px para evitar zoom
    backgroundColor: "transparent",
    color: "#000000",
    border: "none",
    resize: "none",
    overflow: "hidden",
    outline: "none",
    padding: "16px 0",
    transform: isDesktop ? "scale(0.9)" : "scale(0.75)",
    transformOrigin: "left center",
  };

  const buttonStyles: React.CSSProperties = {
    width: "32px",
    height: "32px",
    backgroundColor: "white",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    border: "none",
    flexShrink: 0,
  };

  return (
    <div style={containerStyles}>
      <div style={inputWrapperStyles}>
        <textarea
          style={textareaStyles}
          placeholder="Escribe en un solo mensaje..."
          value={message}
          disabled={disabled}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={handleKeyPress}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
        />
        <button disabled={disabled} style={buttonStyles} onClick={handleClick}>
          <SendIcon color={primaryColor} />
        </button>
      </div>
    </div>
  );
};

export default Input;
