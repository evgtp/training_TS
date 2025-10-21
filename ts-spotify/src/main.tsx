import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import SpotifyWrapper from "./types/SpotifiWrapper.tsx";

createRoot(document.getElementById("root")!).render(
   <StrictMode>
      <SpotifyWrapper>
         <App />
      </SpotifyWrapper>
   </StrictMode>
);
