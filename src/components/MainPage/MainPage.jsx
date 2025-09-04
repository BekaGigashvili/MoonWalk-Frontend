import React, { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import "./MainPage.scss";
import OrderForm from "./OrderForm";
import Gallery from "./Gallery";

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 200;

const MainPage = () => {
  const canvasRef = useRef(null);
  const [images, setImages] = useState([]);
  const [activeTab, setActiveTab] = useState("journey");

  // Canvas animation
  useEffect(() => {
    const frameImages = [];
    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = `/render/${String(i).padStart(4, "0")}.png`;
      frameImages.push(img);
    }
    setImages(frameImages);
  }, []);

  useEffect(() => {
    if (images.length === 0) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const scale = window.devicePixelRatio || 1;
    canvas.width = 2160 * scale;
    canvas.height = 2160 * scale;
    ctx.scale(scale, scale);

    const frameState = { frame: 0 };
    const render = () => {
      const img = images[frameState.frame];
      if (img?.complete) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width / scale, canvas.height / scale);
      }
    };

    gsap.to(frameState, {
      frame: TOTAL_FRAMES - 1,
      snap: "frame",
      ease: "none",
      scrollTrigger: {
        trigger: document.body,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
      },
      onUpdate: render,
    });

    images[0].onload = render;
    if (images[0].complete) render();
  }, [images]);

  return (
    <div
      className="mainpage-container"
      style={{
        backgroundImage: "url('/background.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <canvas ref={canvasRef} className="mainpage-canvas" />

      <header className="mainpage-header">
        <h2 onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          MoonWalk.
        </h2>
        <h5
          onClick={() => {
            localStorage.removeItem("jwt");
            window.location.href = "/";
          }}
        >
          Sign Out
        </h5>
      </header>

      <section className="page">
        <p className="p11">
          Step aboard the Orion Shuttle. Your journey to the Moon begins now
        </p>
        <p className="p12">
          Feel the hum of the engines as the countdown starts. Adventure awaits
        </p>
      </section>

      <section className="page">
        <p className="p2">
          Break through the clouds. The sky turns from blue to black. Gravity
          fades, and your heart beats with the thrill of weightlessness
        </p>
      </section>

      <section className="page">
        <p className="p3">
          Feel the rumble beneath you. The engines roar to life. The world you
          know begins to shrink as you rise toward the unknown
        </p>
      </section>

      <section className="page">
        <p className="p4">
          Circle the Earth in silent wonder. Oceans swirl, continents gleam,
          and cities sparkle like constellations far below
        </p>
      </section>

      <section className="page last-page">
        <div className="tabs-wrapper">
          <div className="tabs-row">
            <h5
              className={activeTab === "journey" ? "active" : ""}
              onClick={() => setActiveTab("journey")}
            >
              Plan Your Journey
            </h5>
            <div className="separation"></div>
            <h5
              className={activeTab === "gallery" ? "active" : ""}
              onClick={() => setActiveTab("gallery")}
            >
              See The Gallery
            </h5>
          </div>

          <div className="tab-content">
            {activeTab === "journey" && <OrderForm />}
            {activeTab === "gallery" && <Gallery />}
          </div>
        </div>
      </section>
    </div>
  );
};

export default MainPage;
