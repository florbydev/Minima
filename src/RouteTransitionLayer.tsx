import React, { useEffect, useMemo, useRef, useState } from "react";
import type { Route } from "./routes";

type Props = {
  route: Route;
  render: (r: Route) => React.ReactNode;
};

type Leaving = {
  route: Route;
  key: string;
};

export const RouteTransitionLayer = ({ route, render }: Props) => {
  const [leaving, setLeaving] = useState<Leaving | null>(null);
  const prevRouteRef = useRef<Route>(route);

  // Keep one leaving screen mounted briefly so it can animate out.
  useEffect(() => {
    const prev = prevRouteRef.current;
    if (prev === route) return;

    // Mount previous as "leaving"
    const leavingKey = `${prev}-${Date.now()}`;
    setLeaving({ route: prev, key: leavingKey });

    prevRouteRef.current = route;

    // Unmount leaving after its exit animation finishes
    const timeout = window.setTimeout(() => setLeaving(null), 320); // matches --t-med-ish
    return () => window.clearTimeout(timeout);
  }, [route]);

  const currentKey = useMemo(() => `${route}-current`, [route]);

  return (
    <div className="scene-layer">
      {/* Leaving screen (exits) */}
      {leaving && (
        <div className="scene scene--exit scene--washIn" key={leaving.key} aria-hidden="true">
          <div className="scene-wash" />
          {render(leaving.route)}
        </div>
      )}

      {/* Current screen (enters) */}
      <div className="scene scene--enter scene--washIn" key={currentKey}>
        <div className="scene-wash" />
        {render(route)}
      </div>
    </div>
  );
};
