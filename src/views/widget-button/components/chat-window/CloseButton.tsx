import CloseIcon from "../../../../assets/icons/CloseIcon";
import { WidgetConfigProps } from "../../../../interfaces/widget";

interface Props {
  config: WidgetConfigProps;
  setWidgetOpen: (value: boolean) => void;
}

const CloseButton = ({ setWidgetOpen }: Props) => {
  const containerStyles: React.CSSProperties = {
    position: "sticky",
    top: 0,
    backgroundColor: "transparent",
    zIndex: 10,
  };

  const buttonStyles: React.CSSProperties = {
    position: "absolute",
    top: "20px", // top-5 en Tailwind (5 * 4px)
    right: "20px", // right-5 en Tailwind (5 * 4px)
    cursor: "pointer",
    transition: "opacity 0.2s ease",
  };

  // Manejador del hover para simular hover:opacity-50
  const handleMouseOver = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.currentTarget.style.opacity = "0.5";
  };

  const handleMouseOut = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.currentTarget.style.opacity = "1";
  };

  return (
    <div style={containerStyles}>
      <button
        style={buttonStyles}
        onClick={() => setWidgetOpen(false)}
        onMouseOver={handleMouseOver}
        onMouseOut={handleMouseOut}
      >
        <CloseIcon color="#1b1b1b" />
      </button>
    </div>
  );
};

export default CloseButton;
