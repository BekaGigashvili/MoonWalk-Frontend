import React, { useState, useEffect } from "react";
import axios from "axios";
import './HotelAdminPage.scss';

const HotelAdminPage = () => {
  const [selected, setSelected] = useState("");
  const [rooms, setRooms] = useState([]);
  const [roomNumber, setRoomNumber] = useState("");
  const [status, setStatus] = useState("");
  const [roomNumberToAdd, setRoomNumberToAdd] = useState("");
  const [capacity, setCapacity] = useState("");
  const [price, setPrice] = useState("");

  const handleLogout = () => {
    localStorage.removeItem("jwt_token");
    window.location.href = "/";
  };

  const handleChange = (e) => {
    const value = e.target.value;
    setSelected(value);

    // Clear rooms if not fetching them
    if (!["all", "available", "reserved", "occupied"].includes(value)) {
      setRooms([]);
    }
  };

  // Fetch rooms only for relevant selections
  useEffect(() => {
    const fetchRooms = async () => {
      if (!["all", "available", "reserved", "occupied"].includes(selected)) return;

      let endpoint = "";
      switch (selected) {
        case "all":
          endpoint = "/room";
          break;
        case "available":
          endpoint = "/room/available";
          break;
        case "reserved":
          endpoint = "/room/reserved";
          break;
        case "occupied":
          endpoint = "/room/occupied";
          break;
        default:
          return;
      }

      try {
        const token = localStorage.getItem("jwt_token");
        const response = await axios.get(`http://localhost:8080${endpoint}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setRooms(response.data);
      } catch (err) {
        console.error("Error fetching rooms:", err);
      }
    };

    fetchRooms();
  }, [selected]);

  // Add new room
  const handleAddRoom = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("jwt_token");
      await axios.post(
        "http://localhost:8080/room/room",
        {
          roomNumber: parseInt(roomNumberToAdd, 10),
          capacity: parseInt(capacity, 10),
          price: parseFloat(price),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );
      alert("Room added successfully!");
      setRoomNumberToAdd("");
      setCapacity("");
      setPrice("");
    } catch (err) {
      console.error(err);
      alert("Failed to add room.");
    }
  };

  // Update room status
  const handleSetStatus = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("jwt_token");
      await axios.post(
        "http://localhost:8080/room/status",
        { roomNumber: parseInt(roomNumber), status },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Status updated successfully!");
      setRoomNumber("");
      setStatus("");
    } catch (err) {
      console.error("Error setting status:", err);
      alert("Failed to update status.");
    }
  };

  return (
    <div className="hotel-admin-container">

      <button className="logout-button" onClick={handleLogout}>
        Logout
      </button>

      <h2 className="hotel-admin-title">Hotel Staff Dashboard</h2>
      <select
        value={selected}
        onChange={handleChange}
        className="hotel-admin-dropdown"
      >
        <option value="">-- Select Option --</option>
        <option value="all">All Rooms</option>
        <option value="available">Available Rooms</option>
        <option value="reserved">Reserved Rooms</option>
        <option value="occupied">Occupied Rooms</option>
        <option value="setStatus">Set Status</option>
        <option value="addRoom">Add Room</option>
      </select>

      {/* Update Room Status Form */}
      {selected === "setStatus" && (
        <form onSubmit={handleSetStatus} className="status-form">
          <h3>Update Room Status</h3>
          <input
            type="number"
            placeholder="Room Number"
            value={roomNumber}
            onChange={(e) => setRoomNumber(e.target.value)}
            required
          />
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            required
          >
            <option value="">-- Select Status --</option>
            <option value="AVAILABLE">AVAILABLE</option>
            <option value="RESERVED">RESERVED</option>
            <option value="OCCUPIED">OCCUPIED</option>
          </select>
          <button type="submit">Update</button>
        </form>
      )}

      {/* Rooms Table */}
      {rooms.length > 0 && ["all", "available", "reserved", "occupied"].includes(selected) && (
        <div className="hotel-admin-table-container">
          <table className="hotel-admin-table">
            <thead>
              <tr>
                <th>Room Number</th>
                <th>Capacity</th>
                <th>Price</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {rooms.map((room) => (
                <tr key={room.id}>
                  <td>{room.roomNumber}</td>
                  <td>{room.capacity}</td>
                  <td>${room.price}</td>
                  <td>{room.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Add Room Form */}
      {selected === "addRoom" && (
        <form className="add-room-form" onSubmit={handleAddRoom}>
          <label>
            Room Number:
            <input
              type="number"
              value={roomNumberToAdd}
              onChange={(e) => setRoomNumberToAdd(e.target.value)}
              required
            />
          </label>
          <label>
            Capacity:
            <input
              type="number"
              value={capacity}
              onChange={(e) => setCapacity(e.target.value)}
              required
            />
          </label>
          <label>
            Price:
            <input
              type="number"
              step="0.01"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
            />
          </label>
          <button type="submit">Add Room</button>
        </form>
      )}
    </div>
  );
};

export default HotelAdminPage;
