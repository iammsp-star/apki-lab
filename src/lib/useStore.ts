import { useState, useEffect } from "react";
import { store } from "./store";

export function useStore<T>(selector: (s: typeof store) => T): T {
  const [value, setValue] = useState(() => selector(store));

  useEffect(() => {
    const unsub = store.subscribe(() => setValue(selector(store)));
    return unsub;
  }, [selector]);

  return value;
}
