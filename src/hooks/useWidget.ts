import { useEffect, useState } from "react";
import { v4 as uuidv4 } from "uuid";

interface Props {
  widgetId: string;
  orgUnitId: string;
}

const useWidget = ({ widgetId, orgUnitId }: Props) => {
  const [widgetOpen, setWidgetOpen] = useState(false);
  const [isStorageReady, setIsStorageReady] = useState(false);

  useEffect(() => {
    localStorage.setItem(`widget_id:${widgetId}`, widgetId);
    localStorage.setItem(`org_unit_id:${widgetId}`, orgUnitId);

    // Genera un sessionId único si no existe
    let sessionId = localStorage.getItem(`session_id:${widgetId}`);
    if (!sessionId) {
      sessionId = uuidv4().toString();
      localStorage.setItem(`session_id:${widgetId}`, sessionId);
    }

    setIsStorageReady(true);
  }, [widgetId, orgUnitId]);

  return {
    widgetOpen,
    isStorageReady,
    setWidgetOpen,
  };
};

export default useWidget;
