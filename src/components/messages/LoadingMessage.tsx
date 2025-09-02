import { useIsDesktop } from "../../hooks/useIsDesktop";

import LoaderMessage from "../../assets/gif/loader-message.gif";

const LoadingMessage = () => {
  const isDesktop = useIsDesktop();

  const containerStyles: React.CSSProperties = {
    boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.05)", // shadow-sm
    borderRadius: "12px", // rounded-xl
    paddingTop: "12px", // py-3
    paddingBottom: "12px", // py-3
    width: isDesktop ? "12%" : "15%", // Más ancho para móvil para mantener proporciones
    marginRight: "auto", // mr-auto
    backgroundColor: "white", // bg-white
  };

  const imageStyles: React.CSSProperties = {
    width: isDesktop ? "35px" : "28px", // Aproximadamente 80% del tamaño en móvil
    height: isDesktop ? "15px" : "12px", // Aproximadamente 80% del tamaño en móvil
    marginLeft: "auto", // mx-auto
    marginRight: "auto", // mx-auto
  };

  return (
    <div style={containerStyles}>
      <img src={LoaderMessage} alt="Loading" style={imageStyles} />
    </div>
  );
};

export default LoadingMessage;
