import { useEffect, useRef } from "react";

export function useUpdateEffect(effect: React.EffectCallback, deps: any[]) {
  const didMount = useRef(false);

  useEffect(() => {
    if (didMount.current) {
      return effect();
    }
    didMount.current = true;
  }, deps);
}
