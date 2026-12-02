import React, { useEffect } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

function App() {
  useEffect(() => {
    const tg = window.Telegram?.WebApp;
    if (!tg) return;

    tg.ready();
    tg.expand();
    tg.setHeaderColor("#FF2200");

    const theme = tg.colorScheme === "dark" ? "toq" : "och";
    const frame = document.querySelector(".app-frame");
    if (frame) {
      frame.src = `/darxan.html?mavzu=${theme}&ichida=1`;
    }

    tg.disableVerticalSwipes?.();
  }, []);

  return (
    <main className="react-shell">
      <iframe
        className="app-frame"
        title="Darxan Burger menyusi"
        src="/darxan.html"
        allow="geolocation; fullscreen"
      />
    </main>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
