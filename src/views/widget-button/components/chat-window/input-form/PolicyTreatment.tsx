import { useIsDesktop } from "../../../../../hooks/useIsDesktop";

import { WidgetConfigProps } from "../../../../../interfaces/widget";

interface Props {
  config: WidgetConfigProps;
}

const PolicyTreatment = ({ config }: Props) => {
  const isDesktop = useIsDesktop();

  const paragraphStyles: React.CSSProperties = {
    fontSize: "12px", // text-xs
    textAlign: "center", // text-center
    marginTop: isDesktop ? "12px" : "8px", // mt-2 (8px) sm:mt-3 (12px)
    color: "black", // text-black
  };

  const linkStyles: React.CSSProperties = {
    textDecoration: "underline", // underline
    cursor: "pointer", // cursor-pointer
  };

  return (
    <p style={paragraphStyles}>
      Al utilizar este chat, estás aceptando nuestras{" "}
      <a
        href={config.policy_treatment_url}
        target="_blank"
        rel="noopener noreferrer"
        style={linkStyles}
      >
        políticas de tratamiento de datos.
      </a>
    </p>
  );
};

export default PolicyTreatment;
