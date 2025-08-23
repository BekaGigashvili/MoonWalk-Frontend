import React, { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import "./MainPage.css";

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 200;

const MainPage = () => {
  const canvasRef = useRef(null);
  const [images, setImages] = useState([]);
  const [activeTab, setActiveTab] = useState("journey");
  const [selectedHotel, setSelectedHotel] = useState("");
  const [rooms, setRooms] = useState([]);
  const [launchDate, setLaunchDate] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);

  const photos = [
    "/logo1.png",
    "/logo2.png",
  ];

  const prevPhoto = () => {
    setCurrentIndex((prev) => (prev === 0 ? photos.length - 1 : prev - 1));
  };

  const nextPhoto = () => {
    setCurrentIndex((prev) => (prev === photos.length - 1 ? 0 : prev + 1));
  };

  // Load frame images
  useEffect(() => {
    const frameImages = [];
    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = `/render/${String(i).padStart(4, "0")}.png`;
      frameImages.push(img);
    }
    setImages(frameImages);
  }, []);

  // Canvas animation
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

  // Add Room
  const handleAddRoom = () => {
    setRooms((prev) => [
      ...prev,
      { id: prev.length + 1, capacity: "", showCapacity: true },
    ]);
  };

  // Change Capacity
  const handleCapacityChange = (id, value) => {
    setRooms((prev) =>
      prev.map((r) => (r.id === id ? { ...r, capacity: value } : r))
    );
  };

  // Remove Room
  const handleRemoveRoom = (id) => {
    setRooms((prev) => prev.filter((r) => r.id !== id));
  };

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

      {/* Header */}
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

      {/* Pages */}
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
            {activeTab === "journey" && (
              <div className="journey-content">
                <div className="journey-form-row">
                  <div className="form-item">
                    <label htmlFor="hotel-select">Choose a Hotel:</label>
                    <select
                      id="hotel-select"
                      value={selectedHotel}
                      onChange={(e) => setSelectedHotel(e.target.value)}
                    >
                      <option value="">--Select a Hotel--</option>
                      <option value="lunar-resort">Lunar Resort</option>
                      <option value="moon-base-1">Moon Base 1</option>
                      <option value="crater-view">Crater View Hotel</option>
                    </select>
                  </div>

                  <div className="form-item">
                    <label htmlFor="passengers-select">Number of Passengers:</label>
                    <select id="passengers-select">
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                        <option key={num} value={num}>
                          {num}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {selectedHotel && (
                  <div className="launch-add-row">
                    {/* Left column: Rooms */}
                    <div className="rooms-column">
                      <label>Choose Rooms:</label>
                      <div className="rooms-list">
                        {rooms.map((room) => (
                          <div className="room-container" key={room.id}>
                            <label className="chosen-room-text">Capacity:</label>
                            <select
                              value={room.capacity}
                              onChange={(e) => handleCapacityChange(room.id, e.target.value)}
                              className="capacity-select"
                            >
                              <option value="">Select</option>
                              {[1, 2, 3, 4, 5].map((num) => (
                                <option key={num} value={num}>{num}</option>
                              ))}
                            </select>
                            {room.capacity && (
                              <button
                                className="remove-btn"
                                onClick={() => handleRemoveRoom(room.id)}
                              >
                                Remove
                              </button>
                            )}
                          </div>
                        ))}
                      </div>

                      {!rooms.some((r) => r.capacity === "") && (
                        <button className="add-room-btn" onClick={handleAddRoom}>
                          + Add Room
                        </button>
                      )}
                    </div>

                    {/* Right column: Launch Date */}
                    <div className="launch-column">
                      <label htmlFor="launch-date">Choose Launch Date:</label>
                      <select
                        id="launch-date"
                        value={launchDate}
                        onChange={(e) => setLaunchDate(e.target.value)}
                      >
                        <option value="">--Select a Date--</option>
                        <option value="2025-09-01">September 1, 2025</option>
                        <option value="2025-09-02">September 2, 2025</option>
                        <option value="2025-09-03">September 3, 2025</option>
                        <option value="2025-09-04">September 4, 2025</option>
                      </select>
                    </div>
                  </div>
                )}

              </div>
            )}

            {activeTab === "gallery" && (
              <div className="gallery-content">
                <div className="carousel">
                  <button className="arrow left" onClick={() => prevPhoto()}>
                    &#10094;
                  </button>

                  <div className="photo-wrapper">
                    <img src={photos[currentIndex]} alt="moon" />
                  </div>

                  <button className="arrow right" onClick={() => nextPhoto()}>
                    &#10095;
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section >
    </div >
  );
};

export default MainPage;
