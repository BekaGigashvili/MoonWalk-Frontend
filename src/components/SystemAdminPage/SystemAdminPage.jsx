import React, { useState, useEffect } from "react";
import axios from "axios";
import "./SystemAdminPage.scss";

const SystemAdminPage = () => {
  const [selected, setSelected] = useState("");
  const [rockets, setRockets] = useState([]);
  const [trips, setTrips] = useState([]);
  const [rocketPrice, setRocketPrice] = useState("");
  const [seats, setSeats] = useState("");
  const [launchDay, setLaunchDay] = useState("");
  const [launchTime, setLaunchTime] = useState("");
  const [rocketId, setRocketId] = useState("");
  const [launchExactTime, setLaunchExactTime] = useState("");

  const handleLogout = () => {
    localStorage.removeItem("jwt_token");
    window.location.href = "/";
  };

  const handleChange = (e) => {
    setSelected(e.target.value);
  };

  // 🔹 Fetch Rockets
  useEffect(() => {
    const fetchRockets = async () => {
      if (selected !== "rockets") return;
      try {
        const token = localStorage.getItem("jwt_token");
        const response = await axios.get("http://localhost:8080/rocket", {
          headers: { Authorization: `Bearer ${token}` }
        });
        setRockets(response.data);
      } catch (err) {
        console.error("Error fetching rockets:", err);
      }
    };
    fetchRockets();
  }, [selected]);

  // 🔹 Fetch Trips
  useEffect(() => {
    const fetchTrips = async () => {
      if (selected !== "tripsEarthToMoon" && selected !== "tripsMoonToEarth") return;
      let endpoint = "earth-moon";
      if (selected === "tripsMoonToEarth") endpoint = "moon-earth";
      if (selected)
        try {
          const token = localStorage.getItem("jwt_token");
          const response = await axios.get(`http://localhost:8080/trip/${endpoint}`, {
            headers: { Authorization: `Bearer ${token}` }
          });
          setTrips(response.data);
        } catch (err) {
          console.error("Error fetching trips:", err);
        }
    };
    fetchTrips();
  }, [selected]);

  // 🔹 Add Rocket
  const handleAddRocket = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("jwt_token");
      await axios.post(
        "http://localhost:8080/rocket",
        {
          price: rocketPrice,
          seatsTotal: parseInt(seats, 10),
          launchDay,
          launchTime
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Rocket added successfully!");
      setRocketPrice("");
      setSeats("");
      setLaunchDay("");
      setLaunchTime("");
    } catch (err) {
      console.error(err);
      alert("Failed to add rocket.");
    }
  };

  // 🔹 Create Trip
  const handleCreateTrip = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("jwt_token");
      await axios.post(
        "http://localhost:8080/trip/create",
        {
          rocketId: parseInt(rocketId, 10),
          launchExactTime
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Trip created successfully!");
      setRocketId("");
      setLaunchExactTime("");
    } catch (err) {
      console.error(err);
      alert("Failed to create trip.");
    }
  };

  return (
    <div className="system-admin-container">

      <button className="logout-button" onClick={handleLogout}>
        Logout
      </button>

      <h2 className="system-admin-title">System Admin Dashboard</h2>

      <select value={selected} onChange={handleChange} className="system-admin-dropdown">
        <option value="">-- Select Option --</option>
        <option value="rockets">View Rockets</option>
        <option value="addRocket">Add Rocket</option>
        <option value="tripsEarthToMoon">Earth To Moon Trips</option>
        <option value="tripsMoonToEarth">Moon To Earth Trips</option>
        <option value="addTrip">Create Trip</option>
      </select>

      {/* Show Rockets Table */}
      {selected === "rockets" && rockets.length > 0 && (
        <div className="system-admin-table-container">
          <h3>All Rockets</h3>
          <table className="system-admin-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Total Seats</th>
                <th>Launch Day</th>
                <th>Launch Time</th>
              </tr>
            </thead>
            <tbody>
              {rockets.map((r) => (
                <tr key={r.id}>
                  <td>{r.id}</td>
                  <td>{r.seatsTotal}</td>
                  <td>{r.launchDay}</td>
                  <td>{r.launchTime}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Show Add Rocket Form */}
      {selected === "addRocket" && (
        <form className="add-rocket-form" onSubmit={handleAddRocket}>
          <label>
            Price:
            <input
              type="text"
              value={rocketPrice}
              onChange={(e) => setRocketPrice(e.target.value)}
              required
            />
          </label>
          <label>
            Seats Total:
            <input
              type="number"
              value={seats}
              onChange={(e) => setSeats(e.target.value)}
              required
            />
          </label>
          <label>
            Launch Day:
            <input
              type="text"
              placeholder="MONDAY / TUESDAY ..."
              value={launchDay}
              onChange={(e) => setLaunchDay(e.target.value)}
              required
            />
          </label>
          <label>
            Launch Time:
            <input
              type="text"
              placeholder="HH:mm"
              value={launchTime}
              onChange={(e) => setLaunchTime(e.target.value)}
              required
            />
          </label>
          <button type="submit">Add Rocket</button>
        </form>
      )}

      {/* Show Trips Table */}
      {(selected === "tripsEarthToMoon" || selected === "tripsMoonToEarth") && trips.length > 0 && (
        <div className="system-admin-table-container">
          <h3>{selected === "tripsEarthToMoon" ? "Earth → Moon Trips" : "Moon → Earth Trips"}</h3>
          <table className="system-admin-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Rocket</th>
                <th>{selected === "tripsEarthToMoon" ? "Launch Time" : "Return Time"}</th>
                <th>Seats Taken</th>
              </tr>
            </thead>
            <tbody>
              {trips.map((t) => (
                <tr key={t.id}>
                  <td>{t.id}</td>
                  <td>{t.rocketId}</td>
                  <td>
                    {selected === "tripsEarthToMoon" ? t.launchExactTime : t.returnExactTime}
                  </td>
                  <td>{t.seatsTaken}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}


      {/* Create Trip Form */}
      {selected === "addTrip" && (
        <form className="add-trip-form" onSubmit={handleCreateTrip}>
          <label>
            Rocket ID:
            <input
              type="number"
              value={rocketId}
              onChange={(e) => setRocketId(e.target.value)}
              required
            />
          </label>
          <label>
            Launch Exact Time:
            <input
              type="datetime-local"
              value={launchExactTime}
              onChange={(e) => setLaunchExactTime(e.target.value)}
              required
            />
          </label>
          <button type="submit">Create Trip</button>
        </form>
      )}
    </div>
  );
};

export default SystemAdminPage;
