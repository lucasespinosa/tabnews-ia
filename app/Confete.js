"use client";

import { useEffect, useState } from "react";

export default function Confete() {
  const [Confetti, setConfetti] = useState(null);
  const [tamanho, setTamanho] = useState(null);
  const [terminou, setTerminou] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelado = false;
    import("react-confetti").then((modulo) => {
      if (!cancelado) setConfetti(() => modulo.default);
    });
    return () => {
      cancelado = true;
    };
  }, []);

  useEffect(() => {
    if (!Confetti || terminou) return;

    function atualizar() {
      setTamanho({ width: window.innerWidth, height: window.innerHeight });
    }
    atualizar();
    window.addEventListener("resize", atualizar);
    return () => window.removeEventListener("resize", atualizar);
  }, [Confetti, terminou]);

  if (!Confetti || !tamanho || terminou) return null;

  return (
    <Confetti
      width={tamanho.width}
      height={tamanho.height}
      numberOfPieces={400}
      recycle={false}
      onConfettiComplete={() => setTerminou(true)}
      style={{ position: "fixed", inset: 0, pointerEvents: "none" }}
    />
  );
}
