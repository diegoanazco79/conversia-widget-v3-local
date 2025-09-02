import Button from "../../../components/form/Button";

import { useIsDesktop } from "../../../hooks/useIsDesktop";

import { WidgetConfigProps } from "../../../interfaces/widget";

interface Props {
  config: WidgetConfigProps;
  handleSendMessage: (message: string) => void;
}

const TopQuestions = ({ config, handleSendMessage }: Props) => {
  const isDesktop = useIsDesktop();

  const topQuestions = config.top_questions || [];

  const containerStyles: React.CSSProperties = {
    marginTop: "40px",
    marginBottom: "40px",
    width: "100%",
    display: "flex",
    justifyContent: "center",
  };

  const innerContainerStyles: React.CSSProperties = {
    width: isDesktop ? "70%" : "100%",
  };

  const textStyles: React.CSSProperties = {
    fontSize: isDesktop ? "16px" : "14px", // text-sm (14px) sm:text-base (16px)
    textAlign: "center",
    marginBottom: "20px", // mb-5
    color: "white",
  };

  const buttonMarginStyles: React.CSSProperties = {
    marginBottom: "20px", // mb-5
  };

  return (
    <div style={containerStyles}>
      <div style={innerContainerStyles}>
        {topQuestions.length > 1 ? (
          <p style={textStyles}>
            Este es el top {topQuestions.length} de preguntas que he resuelto
            últimamente
          </p>
        ) : (
          <p style={textStyles}>
            Esta es la pregunta que más he resuelto últimamente
          </p>
        )}

        {topQuestions.map((question, index) => (
          <div key={index} style={buttonMarginStyles}>
            <Button
              label={question}
              config={config}
              onClick={() => handleSendMessage(question)}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopQuestions;
