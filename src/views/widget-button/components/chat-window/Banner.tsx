import { useMemo } from "react";

import { useIsDesktop } from "../../../../hooks/useIsDesktop";

import { WidgetConfigProps } from "../../../../interfaces/widget";

interface Props {
  isOnline: boolean;
  config: WidgetConfigProps;
}

const Banner = ({ isOnline, config }: Props) => {
  const isDesktop = useIsDesktop();

  const primaryColor = config.base_color || "#17b5a8";
  const chatBubbleColor = config.chat_bubble_color || "#f5f8fa";
  const agents = useMemo(() => config.agents || [], [config.agents]);

  const bannerStyles: React.CSSProperties = {
    height: isOnline ? "15%" : "35%",
    color: "black",
    background: `linear-gradient(${primaryColor} 0%, ${primaryColor}00 100%), rgb(250, 250, 250)`,
  };

  const onlineContainerStyles: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-start",
    paddingLeft: "16px",
    paddingRight: "16px",
  };

  const agentImageStyles: React.CSSProperties = {
    width: isDesktop ? "45px" : "35px",
    height: isDesktop ? "45px" : "35px",
    borderRadius: "50%",
    border: `2px solid ${chatBubbleColor}`,
    marginTop: "16px",
    marginBottom: "16px",
  };

  const infoContainerStyles: React.CSSProperties = {
    display: "flex",
    flexDirection: "column",
    marginLeft: "8px",
  };

  const nameStyles: React.CSSProperties = {
    fontSize: "14px",
    fontWeight: 500,
  };

  const statusContainerStyles: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
  };

  const statusDotStyles: React.CSSProperties = {
    width: "8px",
    height: "8px",
    backgroundColor: "#53aa3d",
    borderRadius: "50%",
    marginRight: "4px",
  };

  const statusTextStyles: React.CSSProperties = {
    fontSize: "12px",
  };

  const offlineContainerStyles: React.CSSProperties = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    height: "100%",
    width: "70%",
    marginLeft: "auto",
    marginRight: "auto",
    textAlign: "center",
  };

  const imagesContainerStyles: React.CSSProperties = {
    display: "flex",
    gap: "-10px",
  };

  const descriptionStyles: React.CSSProperties = {
    fontSize: isDesktop ? "14px" : "12px",
  };

  return (
    <div style={bannerStyles}>
      {isOnline ? (
        <div style={onlineContainerStyles}>
          <img
            src={agents[0]?.image_url}
            alt="Chatbot"
            style={agentImageStyles}
          />
          <div style={infoContainerStyles}>
            <p style={nameStyles}>{agents[0]?.name}</p>
            <div style={statusContainerStyles}>
              <div style={statusDotStyles} />
              <p style={statusTextStyles}>En línea</p>
            </div>
          </div>
        </div>
      ) : (
        <div style={offlineContainerStyles}>
          <div style={imagesContainerStyles}>
            {agents.map((agent, index) => (
              <img
                key={index}
                src={agent.image_url}
                alt={`${agent.name}-avatar`}
                loading="lazy"
                style={{
                  width: isDesktop ? "80px" : "70px",
                  height: isDesktop ? "80px" : "70px",
                  borderRadius: "50%",
                  border: `2px solid ${primaryColor}`,
                  marginLeft: index > 0 ? "-15px" : "0",
                  zIndex: 3,
                  marginTop: "16px",
                  marginBottom: "16px",
                }}
                decoding="async"
              />
            ))}
          </div>
          <p style={descriptionStyles}>
            {config.chat_description || "Hola 👋🏻."}
          </p>
        </div>
      )}
    </div>
  );
};

export default Banner;
