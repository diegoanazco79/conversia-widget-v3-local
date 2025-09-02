const apiBaseUrl = import.meta.env.VITE_API_URL;

/**
 * Obtiene (o genera) el sessionId para el widget.
 * En el nuevo flujo, la sesión se genera en el frontend.
 */
const getConversationSession = async (
  _integrationId: string,
  sessionId: string
) => {
  // Simplemente retorna el sessionId generado en el frontend
  return sessionId;
};

/**
 * Envía un mensaje del usuario al servicio de canal usando los nuevos endpoints y headers.
 */
const sendMessageToChannel = async (
  message: string,
  integrationId: string,
  sessionId: string
) => {
  const response = await fetch(`${apiBaseUrl}/widget/send`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Integration-ID": integrationId,
      "X-Session-ID": sessionId,
    },
    body: JSON.stringify({
      message,
      session_id: sessionId,
      integration_id: integrationId,
    }),
  });

  if (!response.ok) {
    throw new Error(`Error: ${response.statusText}`);
  }

  return await response.json();
};

export const channelsService = {
  sendMessageToChannel,
  getConversationSession,
};
