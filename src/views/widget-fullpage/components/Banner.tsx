import Avatar from "../../../components/avatar/Avatar";
import QuestionsCarousel from "./QuestionsCarousel";

import { useIsDesktop } from "../../../hooks/useIsDesktop";

import { WidgetConfigProps } from "../../../interfaces/widget";

interface Props {
  config: WidgetConfigProps;
  showLabels: boolean;
  handleSendMessage?: (message: string) => void;
}

const Banner = ({ config, showLabels, handleSendMessage }: Props) => {
  const welcomeMessage = config.chat_description || "";
  const captionWelcomeMessage = config.caption_welcome_message || "";

  const isDesktop = useIsDesktop();

  const containerStyles: React.CSSProperties = {
    marginTop: showLabels ? "40px" : isDesktop ? "40px" : "8px",
    marginBottom: showLabels ? "40px" : "0px",
  };

  const flexContainerStyles: React.CSSProperties = {
    display: "flex",
    width: "100%",
    justifyContent: "flex-start",
    alignItems: "flex-start",
  };

  const avatarContainerStyles: React.CSSProperties = {
    width: "fit-content",
  };

  const avatarSizeStyles: React.CSSProperties = {
    width: isDesktop ? "100px" : "64px",
    height: isDesktop ? "100px" : "64px",
  };

  const labelsContainerStyles: React.CSSProperties = {};

  const captionTextStyles: React.CSSProperties = {
    color: "white",
    fontSize: isDesktop ? "30px" : "18px", // text-3xl -> 30px, text-lg -> 18px
    fontWeight: 500, // font-medium
    textAlign: "center",
    marginBottom: "20px", // mb-5
  };

  const messageTextStyles: React.CSSProperties = {
    color: "white",
    fontSize: isDesktop ? "48px" : "24px", // text-5xl -> 48px, text-2xl -> 24px
    fontWeight: 600, // font-semibold
    textAlign: "center",
  };

  return (
    <div style={containerStyles}>
      <div style={flexContainerStyles}>
        <div style={avatarContainerStyles}>
          <div style={avatarSizeStyles}>
            <Avatar config={config} shape="rounded" isOnline />
          </div>
        </div>

        {!showLabels && (
          <QuestionsCarousel
            config={config}
            handleSendMessage={handleSendMessage}
          />
        )}
      </div>
      {showLabels && (
        <div style={labelsContainerStyles}>
          <p style={captionTextStyles}>{captionWelcomeMessage}</p>
          <p style={messageTextStyles}>{welcomeMessage}</p>
        </div>
      )}
    </div>
  );
};

export default Banner;
