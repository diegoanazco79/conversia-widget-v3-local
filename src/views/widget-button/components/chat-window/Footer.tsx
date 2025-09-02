const Footer = () => {
  const containerStyles: React.CSSProperties = {
    height: "5%",
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-start",
    paddingLeft: "16px",
    paddingRight: "16px",
    backgroundColor: "#fafafa",
  };

  const textStyles: React.CSSProperties = {
    fontSize: "12px",
    color: "#80908d",
  };

  const linkStyles: React.CSSProperties = {
    color: "#0bc1c1",
    fontWeight: 600,
    cursor: "pointer",
  };

  return (
    <div style={containerStyles}>
      <p style={textStyles}>
        ⚡ Powered by{" "}
        <a
          href="https://conversia.impulse.lat/"
          target="_blank"
          rel="noopener noreferrer"
          style={linkStyles}
        >
          Conversia
        </a>
      </p>
    </div>
  );
};

export default Footer;
