import { useState, useEffect } from "react";

/**
 * Custom hook que detecta si la pantalla actual es de tamaño desktop (>= 640px)
 * @param breakpoint - El ancho en píxeles a partir del cual se considera desktop (por defecto: 640)
 * @returns boolean que indica si la pantalla es de tamaño desktop
 */
export const useIsDesktop = (breakpoint = 640): boolean => {
  const [isDesktop, setIsDesktop] = useState(
    typeof window !== "undefined" ? window.innerWidth >= breakpoint : false
  );

  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleResize = () => {
      setIsDesktop(window.innerWidth >= breakpoint);
    };

    // Verificar el tamaño inicial
    handleResize();

    // Agregar el event listener para monitorear cambios
    window.addEventListener("resize", handleResize);

    // Limpiar el event listener cuando el componente se desmonte
    return () => window.removeEventListener("resize", handleResize);
  }, [breakpoint]);

  return isDesktop;
};
