import Input from "../../../../../components/form/Input";
import PolicyTreatment from "./PolicyTreatment";

import { useIsDesktop } from "../../../../../hooks/useIsDesktop";

import { WidgetConfigProps } from "../../../../../interfaces/widget";

interface Props {
  config: WidgetConfigProps;
  loadingSession: boolean;
  acceptPolicy: boolean;
  handleSendMessage: (message: string) => void;
  handleAcceptPolicy: () => void;
}

const InputForm = ({
  config,
  loadingSession,
  acceptPolicy,
  handleSendMessage,
  handleAcceptPolicy,
}: Props) => {
  const isDesktop = useIsDesktop();

  const baseColor = config.base_color || "#17b5a8";
  const chatBubbleColor = config.chat_bubble_color || "#a2fff7";

  const containerStyles: React.CSSProperties = {
    height: isDesktop ? "20%" : "15%",
  };

  const acceptedFormStyles: React.CSSProperties = {
    backgroundColor: "#F5F5F5",
    padding: "16px",
    display: "flex",
    flexDirection: "column",
    width: "100%",
    height: "100%",
    justifyContent: "center",
  };

  const nonAcceptedFormStyles: React.CSSProperties = {
    backgroundColor: baseColor,
    padding: "16px",
    display: "grid",
    gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
    columnGap: "16px", // gap-x-4
    width: "100%",
    height: "100%",
    justifyContent: "center",
  };

  const policyContainerStyles: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    gridColumn: "span 3 / span 3", // col-span-3
  };

  const buttonContainerStyles: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    gridColumn: "span 1 / span 1", // col-span-1
  };

  const acceptButtonStyles: React.CSSProperties = {
    width: "100%",
    fontSize: "14px", // text-sm
    borderRadius: "8px", // rounded-lg
    padding: "8px", // p-2
    cursor: "pointer",
    backgroundColor: chatBubbleColor,
    transition: "opacity 0.2s ease",
  };

  // Handlers para simular hover:opacity-90
  const handleMouseOver = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.currentTarget.style.opacity = "0.9";
  };

  const handleMouseOut = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.currentTarget.style.opacity = "1";
  };

  return (
    <div style={containerStyles}>
      {acceptPolicy ? (
        <div style={acceptedFormStyles}>
          <Input
            config={config}
            disabled={loadingSession}
            handleSendMessage={handleSendMessage}
          />
          <PolicyTreatment config={config} />
        </div>
      ) : (
        <div style={nonAcceptedFormStyles}>
          <div style={policyContainerStyles}>
            <PolicyTreatment config={config} />
          </div>
          <div style={buttonContainerStyles}>
            <button
              style={acceptButtonStyles}
              onClick={handleAcceptPolicy}
              onMouseOver={handleMouseOver}
              onMouseOut={handleMouseOut}
            >
              Acepto
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default InputForm;
