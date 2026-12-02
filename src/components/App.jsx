import { useEffect, useRef } from "react";

export default function App() {
  const frameRef = useRef(null);

  useEffect(() => {
    const tg = window.Telegram?.WebApp;

    if (tg) {
      tg.ready();
      tg.expand();

      if (typeof tg.setHeaderColor === "function") {
        tg.setHeaderColor("#FF2200");
      }

      tg.disableVerticalSwipes?.();

      const theme = tg.colorScheme === "dark" ? "toq" : "och";
      frameRef.current?.setAttribute(
        "src",
        `/darxan.html?mavzu=${theme}&ichida=1`,
      );
    }
  }, []);

  return (
    <main className="react-shell">
      <iframe
        ref={frameRef}
        className="app-frame"
        title="Darxan Burger menyusi"
        src="/darxan.html"
        allow="geolocation; fullscreen"
      />
    </main>
  );
}
