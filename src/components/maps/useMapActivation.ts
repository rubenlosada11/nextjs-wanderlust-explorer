"use client";

import { useCallback, useState } from "react";

export function useMapActivation() {
  const [active, setActive] = useState(false);

  const activate = useCallback(() => setActive(true), []);
  const deactivate = useCallback(() => setActive(false), []);

  return { active, activate, deactivate };
}
