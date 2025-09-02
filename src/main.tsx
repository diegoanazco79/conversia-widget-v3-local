import { createRoot } from "react-dom/client";

import App from "./App";
import { WidgetConfigProps } from "./interfaces/widget";

import "./index.css";

declare global {
  interface Window {
    loadChatWidget?: (
      widgetId: string,
      orgUnitId: string,
      config: WidgetConfigProps
    ) => void;
  }
}

// Función para cargar el CSS de manera dinámica y esperar a que se cargue completamente
const loadWidgetStyles = (shadowRoot: ShadowRoot, callback: () => void) => {
  // Inyectar la fuente Montserrat desde Google Fonts, si aún no se ha agregado.
  if (!document.getElementById('montserrat-font')) {
    const fonts = document.createElement("link");
    fonts.id = 'montserrat-font';
    fonts.type = "text/css";
    fonts.rel = "stylesheet";
    fonts.href =
      "https://fonts.googleapis.com/css2?family=Montserrat:wght@100;200;300;400;500;600;700&display=swap";
    document.head.appendChild(fonts);
  }

  // Inyectar el CSS principal del widget, si aún no se ha agregado.
  const existingLink = shadowRoot.getElementById(
    "widget-css"
  ) as HTMLLinkElement;
  if (!existingLink) {
    const link = document.createElement("link");
    link.id = "widget-css";
    link.rel = "stylesheet";
    link.href = import.meta.env.VITE_STYLES_URL as string;
    // Llamamos al callback cuando se haya cargado el CSS.
    link.onload = () => callback();
    shadowRoot.appendChild(link);
  } else {
    // Si ya existe, simplemente ejecutamos el callback.
    callback();
  }
};

// Detectamos el entorno en el que se está ejecutando la aplicación
const enviroment = import.meta.env.VITE_ENV as string;

if (enviroment === "local") {
  createRoot(document.getElementById("root")!).render(
    <App
      widgetId="fb04da67-0144-402d-a58b-a50fa47eb381"
      orgUnitId="8c36eeae-3037-40a0-be5e-89f0f669654e"
      config={{
        agents: [
          {
            name: "Sofía",
            image_url: "https://i.imgur.com/weP3kWE.png",
          },
        ],
        base_color: "#FF6421",
        text_color: "black",
        display_mode: "button",
        top_questions: [
          "¿Cuánto tiempo duran las licenciaturas",
          "¿Qué certificaciones obtengo al terminar mi licenciatura?",
          "¿Cuánto me costaría una licenciatura?",
        ],
        capture_url_parameters: true,
        button_position: "bottom-left",
        show_agent_photo: true,
        welcome_message:
          "Hola👋, Diego Añazco, estoy encantando de ayudar con cualquier cosa",
        chat_bubble_color: "#FEDDCB",
        chat_description:
          "Conversemos y te cuento todo sobre nuestras Licenciaturas en Comunicación Online 📚",
        background_img_url: "https://i.imgur.com/aRKkjpY.png",
        policy_treatment_url: "https://www.anahuac.mx/aviso-de-privacidad",
        caption_welcome_message: "Hola, ",
        require_data_policy_acceptance: false,
      }}
    />
  );
} else {
  // En otro entorno (producción), configuramos loadChatWidget
  if (typeof window !== "undefined") {
    window.loadChatWidget = (widgetId, orgUnitId, config) => {
      // Crear un ID único para cada widget
      const uniqueId = `conversia-widget-container-${widgetId}`;
      
      // Verifica si ya existe el contenedor específico en el DOM
      let widgetContainer = document.getElementById(uniqueId);

      if (!widgetContainer) {
        widgetContainer = document.createElement("div");
        widgetContainer.id = uniqueId;

        // Find the specific container by ID instead of by class
        const fullPageContainer = document.getElementById(
          "conversia-landing-page-container"
        );

        const customDivContainer = document.getElementById(
          "conversia-custom-div-container"
        );

        if (fullPageContainer) {
          // Insert into the specific container
          fullPageContainer.appendChild(widgetContainer);
        } else if (customDivContainer) {
          // Insert into the custom div container
          customDivContainer.appendChild(widgetContainer);
        } else {
          // Fallback to body if container not found
          document.body.appendChild(widgetContainer);
        }

        // Creamos el Shadow Root solo si el contenedor es nuevo
        const shadowRoot = widgetContainer.attachShadow({ mode: "open" });

        // Creamos un contenedor interno para React
        const reactContainer = document.createElement("div");
        shadowRoot.appendChild(reactContainer);

        // Cargamos los estilos dentro del Shadow DOM y, cuando estén listos, renderizamos el widget
        loadWidgetStyles(shadowRoot, () => {
          const root = createRoot(reactContainer);
          root.render(
            <App widgetId={widgetId} orgUnitId={orgUnitId} config={config} />
          );
        });
      } else {
        console.warn(`Widget with ID ${widgetId} is already loaded`);
      }
    };
  }
}