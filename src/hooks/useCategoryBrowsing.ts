import { useEffect, useState } from "react";
import {
  parseBrowse,
  serializeBrowse,
  type BrowseState,
} from "../utils/categoryBrowsing";
export function useCategoryBrowsing() {
  const [state, setState] = useState(() => parseBrowse(window.location.search));
  useEffect(() => {
    const pop = () => setState(parseBrowse(window.location.search));
    window.addEventListener("popstate", pop);
    return () => window.removeEventListener("popstate", pop);
  }, []);
  const update = (patch: Partial<BrowseState>, reset = true) => {
    const next = {
      ...state,
      ...(reset ? { page: 1, loaded: 0 } : {}),
      ...patch,
    };
    const q = serializeBrowse(next);
    history.replaceState({ ...history.state, scrollY: window.scrollY }, "");
    history.pushState({}, "", location.pathname + (q ? "?" + q : ""));
    setState(next);
  };
  return { state, update };
}
