import { useEffect, useState } from "react";
import { spotService } from "../services/goldMarket.mjs";
export function useGoldMarket() {
  const [state, setState] = useState(spotService.snapshot);
  useEffect(() => {
    let disposed = false;
    const update = async () => {
      if (document.hidden) return;
      const next = await spotService.refresh();
      if (!disposed) setState(next);
    };
    void update();
    const timer = window.setInterval(update, 60_000);
    document.addEventListener("visibilitychange", update);
    return () => {
      disposed = true;
      clearInterval(timer);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);
  return state;
}
