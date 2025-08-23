import React, { useState } from "react";
import "./MainPage.css";

const JourneyForm = () => {
  const [selectedHotel, setSelectedHotel] = useState("");
  const [rooms, setRooms] = useState([]);

  const handleAddRoom = () => {
    setRooms((prev) => [
      ...prev,
      { id: prev.length + 1, capacity: "", showCapacity: true },
    ]);
  };

  const handleCapacityChange = (id, value) => {
    setRooms((prev) =>
      prev.map((r) => (r.id === id ? { ...r, capacity: value } : r))
    );
  };

  const handleRemoveRoom = (id) => {
    setRooms((prev) => prev.filter((r) => r.id !== id));
  };

  return (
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

      <div className="add-room-wrapper">
        {rooms.map((room) => (
          <div
            key={room.id}
            style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}
          >
            <label>Room {room.id} Capacity:</label>
            <select
              value={room.capacity}
              onChange={(e) => handleCapacityChange(room.id, e.target.value)}
            >
              <option value="">Select capacity</option>
              {[1, 2, 3, 4, 5].map((num) => (
                <option key={num} value={num}>
                  {num}
                </option>
              ))}
            </select>

            <button
              style={{
                padding: "0.3rem 0.6rem",
                borderRadius: "8px",
                border: "1px solid red",
                background: "rgba(255,0,0,0.2)",
                color: "white",
                cursor: "pointer",
              }}
              onClick={() => handleRemoveRoom(room.id)}
            >
              Remove
            </button>
          </div>
        ))}

        {/* Show Add Room button only if hotel is selected AND there is no empty dropdown room */}
        {selectedHotel && !rooms.some((r) => r.capacity === "") && (
          <button className="add-room-btn" onClick={handleAddRoom}>
            + Add Room
          </button>
        )}
      </div>
    </div>
  );
};

export default JourneyForm;
