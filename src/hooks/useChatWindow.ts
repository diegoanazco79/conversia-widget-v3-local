import { useEffect, useState, useCallback, useRef } from "react";
import { channelsService } from "../services/channel";
import { textSplitter } from "../utils/textAdapter";
import { WidgetConfigProps } from "../interfaces/widget";
import { Message } from "../interfaces/message";

interface Props {
  config: WidgetConfigProps;
  isStorageReady: boolean;
  widgetId: string;
}

const useChatWindow = ({ config, isStorageReady, widgetId }: Props) => {
  const [loadingMessages, setLoadingMessages] = useState(true);
  const [loadingSending, setLoadingSending] = useState(false);
  const [loadingSession, setLoadingSession] = useState(true);

  const [messages, setMessages] = useState<Message[]>([]);
  const [isOnline, setIsOnline] = useState(false);

  // SessionId generado y guardado en localStorage por useWidget
  const [sessionId] = useState<string | null>(
    window.localStorage.getItem(`session_id:${widgetId}`)
  );

  const [acceptPolicy, setAcceptPolicy] = useState(true);

  // Ref para el EventSource
  const eventSourceRef = useRef<EventSource | null>(null);

  /**
   * Obtiene los mensajes iniciales cuando el storage está listo
   */
  const getInitialMessages = async () => {
    try {
      setLoadingMessages(true);

      if (!isStorageReady) return;

      const storeMessages = window.localStorage.getItem(`messages:${widgetId}`);
      const storeAcceptPolicy = window.localStorage.getItem(
        `accept_policy:${widgetId}`
      );

      if (storeMessages) {
        setMessages(JSON.parse(storeMessages));
        setAcceptPolicy(JSON.parse(storeAcceptPolicy!));
        setIsOnline(true);
      } else {
        const initialMessage = config.welcome_message || "Hola 👋🏻.";
        const policyConfig =
          config.require_data_policy_acceptance === true ? false : true;

        window.localStorage.setItem(
          `accept_policy:${widgetId}`,
          JSON.stringify(policyConfig)
        );
        setAcceptPolicy(policyConfig);

        window.localStorage.setItem(
          `messages:${widgetId}`,
          JSON.stringify([{ message: initialMessage, speaker: "assistant" }])
        );
        setMessages([{ message: initialMessage, speaker: "assistant" }]);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoadingMessages(false);
      setLoadingSession(false);
    }
  };

  /**
   * Envía el mensaje al canal y agrega el "loading_response"
   */
  const handleSendMessage = async (message: string) => {
    if (!message) return;
    if (
      messages.length > 0 &&
      messages[messages.length - 1].message === "loading_response"
    )
      return;

    try {
      setLoadingSending(true);

      const storeMessages = JSON.parse(
        window.localStorage.getItem(`messages:${widgetId}`) || "[]"
      );
      const newStoreMessages = [...storeMessages, { message, speaker: "user" }];
      window.localStorage.setItem(
        `messages:${widgetId}`,
        JSON.stringify(newStoreMessages)
      );

      setMessages((prevMessages) => {
        const filteredMessages = prevMessages.filter(
          (msg) => msg.message !== "loading_response"
        );
        return [
          ...filteredMessages,
          { message, speaker: "user" },
          { message: "loading_response", speaker: "assistant" },
        ];
      });

      // Llama al nuevo endpoint
      await channelsService.sendMessageToChannel(message, widgetId, sessionId!);
    } catch (error) {
      console.error(error);
    } finally {
      setLoadingSending(false);
    }
  };

  /**
   * Acepta la política y la guarda en localStorage
   */
  const handleAcceptPolicy = () => {
    window.localStorage.setItem(
      `accept_policy:${widgetId}`,
      JSON.stringify(true)
    );
    setAcceptPolicy(true);
  };

  /**
   * Establece la conexión SSE con reconexión automática
   */
  const setupSSEConnection = useCallback(() => {
    if (eventSourceRef.current) {
      eventSourceRef.current.close();
    }
    if (!sessionId) return;

    const apiBaseUrl = import.meta.env.VITE_API_URL;
    const eventSource = new EventSource(
      `${apiBaseUrl}/widget/stream?session_id=${sessionId}&integration_id=${widgetId}`
    );
    eventSourceRef.current = eventSource;

    eventSource.onmessage = (event) => {
      setIsOnline(true);
      try {
        const data = JSON.parse(event.data);
        console.log("SSE message received:", data);
        if (data) {
          console.log("Entra");
          const splitMessages = textSplitter(data.message, 300);
          setMessages((prevMessages) => [
            ...prevMessages.slice(0, -1),
            ...splitMessages.map((msg) => ({
              message: msg,
              speaker: "assistant",
            })),
          ]);
          const storeMessages = JSON.parse(
            window.localStorage.getItem(`messages:${widgetId}`) || "[]"
          );
          const newStoreMessages = [
            ...storeMessages,
            ...splitMessages.map((msg) => ({
              message: msg,
              speaker: "assistant",
            })),
          ];
          window.localStorage.setItem(
            `messages:${widgetId}`,
            JSON.stringify(newStoreMessages)
          );
        }
      } catch (e) {
        console.error("Error parsing SSE message", e);
      }
    };

    eventSource.onerror = (error) => {
      console.error("SSE error", error);
      eventSource.close();
      setTimeout(() => {
        setupSSEConnection();
      }, 1000);
    };

    return () => {
      eventSource.close();
    };
  }, [sessionId, widgetId]);

  useEffect(() => {
    if (!sessionId) return;
    const cleanup = setupSSEConnection();
    return cleanup;
  }, [sessionId, setupSSEConnection]);

  useEffect(() => {
    if (isStorageReady) {
      getInitialMessages();
    }
  }, [isStorageReady]); // eslint-disable-line react-hooks/exhaustive-deps

  return {
    messages,
    loadingMessages,
    loadingSending,
    isOnline,
    loadingSession,
    acceptPolicy,
    setMessages,
    setIsOnline,
    handleSendMessage,
    handleAcceptPolicy,
  };
};

export default useChatWindow;
