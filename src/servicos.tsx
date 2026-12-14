import { createRoot } from "react-dom/client";
import Galaxy from "./components/Galaxy";
import { useViewport } from "./useViewport";
import { QUALITY, budgetDpr } from "./quality";

// Fundo da página Serviços: o mesmo céu de estrelas do portfólio, com os mesmos
// parâmetros (ver App.tsx), mas parado e sem warp — aqui ele é só cenário para o texto.
function Sky() {
  const viewport = useViewport();
  const dpr = budgetDpr(viewport.width, viewport.height, QUALITY.galaxyDpr, QUALITY.galaxyPixels);
  return (
    <Galaxy
      density={2.9}
      glowIntensity={0.3}
      flareIntensity={1.1}
      starSpeed={0}
      mouseRepulsion={false}
      clickWarp={false}
      starColors={[]}
      hueShift={140}
      saturation={0}
      starSize={0.65}
      twinkleIntensity={0.3}
      speed={0.2}
      rotationSpeed={0}
      layers={QUALITY.galaxyLayers}
      direction="forward"
      repulsionStrength={1.8}
      mouseInteraction
      intro={false}
      lightMode={false}
      dpr={dpr}
    />
  );
}

createRoot(document.getElementById("sky")!).render(<Sky />);
