import { useEffect, useRef } from "react";
import { contactInfo } from "../data/portfolio";
import "./Hero.css";

export function SocialLinks() {
  return <>
    <a href={contactInfo.github} target="_blank" rel="noreferrer">GitHub ↗</a>
    <a href={contactInfo.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
  </>;
}

// Sample a twisted ring in 3D and project its surface onto a transparent canvas.
function PointCloud() {
  const ref = useRef(null);
  useEffect(() => {
    const ctx = ref.current.getContext("2d");
    if (!ctx) return;
    const { sin, cos, PI } = Math;
    ctx.scale(2, 2);
    ctx.translate(300, 250);
    ctx.rotate(-0.51);
    for (let i = 0; i < 340; i++) {
      const u = i * PI / 170;
      for (let j = 0; j < 105; j++) {
        const v = j * PI / 52.5 + u * 2;
        const r = 169 + (69 + 19 * sin(3 * u)) * cos(v);
        const z = 72 * sin(v) + 64 * sin(2 * u + 0.6);
        const depth = r * sin(u) * 0.81 + z * 0.58;
        const size = 1.12 + depth / 490;
        ctx.fillStyle = "rgba(239,220,189," + (0.48 + depth / 600) + ")";
        ctx.fillRect(r * cos(u), r * sin(u) * 0.58 - z * 0.81, size, size);
      }
    }
    return () => { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, 1200, 1000); };
  }, []);
  return <canvas ref={ref} aria-hidden="true" width="1200" height="1000" />;
}

export function Hero() {
  return (
    <header id="top">
      <div className="hero">
        <div className="intro">
          <div className="eyebrow">AI Systems &amp; Software Engineer</div>
          <h1>Shivnarain Sarin</h1>
          <p>I build and evaluate AI systems, from GPU kernels and recommendation engines to autonomous agents.</p>
          <div className="affiliation">Research Assistant at Northeastern University<br />MS in AI · SF Bay Area</div>
          <div className="actions">
            <a className="primary" href="#projects">Explore work ↓</a>
            <SocialLinks />
          </div>
        </div>
        <PointCloud />
      </div>
      <div className="highlights">
        <a href="#workbench"><b>Most Technical Hack</b>UC Berkeley AI Hackathon</a>
        <a href="#cuda-engine"><b>Published on PyPI</b>Cuda-Engine</a>
        <a href="#rankflow"><b>7.41 ms p95</b>RankFlow · local read latency</a>
        <a href="#tinylm"><b>275M parameters</b>TinyLM · trained from scratch</a>
      </div>
    </header>
  );
}
