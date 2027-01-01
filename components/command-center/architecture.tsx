"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { profileData } from "@/data/profile";
import { onceInView, prefersStill } from "@/lib/stage";

const nodes = profileData.architecture;
const STOP_MS = 1100;
const TRAVEL_MS = 430;

/** The system map. A request lights up each layer on its way from the screen to the cloud. */
export function Architecture() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [moving, setMoving] = useState(false);
  const [sending, setSending] = useState(false);

  useEffect(() => onceInView(ref.current!, () => setSending(!prefersStill())), []);

  useEffect(() => {
    if (!sending) return;
    if (active === nodes.length - 1) {
      setSending(false);
      return;
    }
    const timer = window.setTimeout(
      () => {
        if (moving) setActive(active + 1);
        setMoving(!moving);
      },
      moving ? TRAVEL_MS : STOP_MS
    );
    return () => clearTimeout(timer);
  }, [sending, active, moving]);

  const pick = (index: number, send: boolean) => {
    setActive(index);
    setMoving(false);
    setSending(send && !prefersStill());
  };

  return (
    <section id="architecture" className="band">
      <h2>How I build</h2>
      <p className="lead">Follow a request from the screen to the cloud, or tap a layer.</p>
      <div ref={ref} className="system">
        {nodes.map((node, i) => (
          <Fragment key={node.name}>
            {i > 0 && <i className={moving && active === i - 1 ? "moving" : ""} />}
            <button aria-pressed={i === active} onClick={() => pick(i, false)}>
              {node.name}
            </button>
          </Fragment>
        ))}
      </div>
      <p className="system-note" aria-live={sending ? "off" : "polite"}>
        {nodes[active].tooltip}
      </p>
      <button className="btn" onClick={() => pick(0, true)}>
        Send a request
      </button>
    </section>
  );
}
