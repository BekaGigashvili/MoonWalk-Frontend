import React, { useState, useEffect } from "react";
import axios from "axios";
import "./OrderForm.scss";

const OrderForm = () => {
  const [hotels, setHotels] = useState([]);
  const [capacities, setCapacities] = useState({});
  const [launchDates, setLaunchDates] = useState({});
  const [returnDates, setReturnDates] = useState({});

  const [selectedHotel, setSelectedHotel] = useState("");
  const [numPassengers, setNumPassengers] = useState(1);
  const [selectedRooms, setSelectedRooms] = useState([]); 
  const [selectedRoomsQuantity, setSelectedRoomsQuantity] = useState([]); 
  const [launchDate, setLaunchDate] = useState("");
  const [returnDate, setReturnDate] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:8080/hotels", {
        headers: { Authorization: `Bearer ${localStorage.getItem("jwt_token")}` },
      })
      .then((res) => setHotels(res.data))
      .catch((err) => console.error(err));
  }, []);

  useEffect(() => {
    if (!numPassengers) return;

    axios
      .get(`http://localhost:8080/trip/launch/${numPassengers}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("jwt_token")}` },
      })
      .then((res) => {
        setLaunchDates(res.data);
        setLaunchDate("");
      })
      .catch((err) => console.error(err));
  }, [numPassengers]);

  useEffect(() => {
    if (!numPassengers) return;

    axios
      .get(`http://localhost:8080/trip/return/${numPassengers}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("jwt_token")}` },
      })
      .then((res) => {
        setReturnDates(res.data);
        setReturnDate("");
      })
      .catch((err) => console.error(err));
  }, [numPassengers]);

  useEffect(() => {
    if (!selectedHotel || !launchDate || !returnDate) {
      setCapacities({});
      setSelectedRooms([]);
      setSelectedRoomsQuantity([]);
      return;
    }

    axios
      .get(`http://localhost:8080/room/capacities/${selectedHotel}/${launchDate}/${returnDate}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("jwt_token")}` },
      })
      .then((res) => {
        setCapacities(res.data);
        setSelectedRooms([]);
        setSelectedRoomsQuantity([]);
      })
      .catch((err) => console.error(err));
  }, [selectedHotel, launchDate, returnDate]);

  const handleAddRoom = () => {
    setSelectedRooms((prev) => [...prev, ""]);
    setSelectedRoomsQuantity((prev) => [...prev, ""]);
  };

  const handleRemoveRoom = (index) => {
    const removedCapacity = selectedRooms[index];
    if (removedCapacity) {
      setCapacities((prev) => ({
        ...prev,
        [removedCapacity]: prev[removedCapacity] + 1,
      }));
    }
    setSelectedRooms((prev) => prev.filter((_, i) => i !== index));
    setSelectedRoomsQuantity((prev) => prev.filter((_, i) => i !== index));
  };

  const handleChangeRoomCapacity = (index, value) => {
    const oldCapacity = selectedRooms[index];
    const newCapacity = parseInt(value);

    if (newCapacity === oldCapacity) return;

    if (capacities[newCapacity] > 0) {
      setCapacities((prev) => ({
        ...prev,
        [newCapacity]: prev[newCapacity] - 1,
        ...(oldCapacity ? { [oldCapacity]: prev[oldCapacity] + 1 } : {}),
      }));
      setSelectedRooms((prev) =>
        prev.map((c, i) => (i === index ? newCapacity : c))
      );
      setSelectedRoomsQuantity((prev) =>
        prev.map((q, i) => (i === index ? 1 : q))
      );
    } else {
      alert("No more rooms with this capacity available");
    }
  };

  const handleChangeRoomQuantity = (index, value) => {
    setSelectedRoomsQuantity((prev) =>
      prev.map((q, i) => (i === index ? Number(value) : q))
    );
  };

  const handlePlaceOrder = () => {
    const orderData = {
      tripBookingRequest: {
        tripId: Number(launchDate),
        returnTripId: Number(returnDate),
        numPassengers: numPassengers
      },
      roomBookingRequest: {
        hotelId: Number(selectedHotel),
        rooms: selectedRooms.map((cap, i) => ({
          capacity: Number(cap),
          quantity: Number(selectedRoomsQuantity[i])
        })),
        tripId: Number(launchDate),
        returnTripId: Number(returnDate)
      },
      stripeRequest: {
        paymentMethodType: "CARD"
      }
    };

    axios.post("http://localhost:8080/order/checkout", orderData, {
      headers: { Authorization: `Bearer ${localStorage.getItem("jwt_token")}` },
    })
      .then(res => {
        const { sessionUrl } = res.data;
        if (sessionUrl) {
          window.location.href = sessionUrl;
        } else {
          alert("Failed to create checkout session.");
        }
      })
      .catch(err => {
        console.error(err);
        alert("Failed to place order.");
      });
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
            <option value="">Select Hotel</option>
            {Object.entries(hotels).map(([id, name]) => (
              <option key={id} value={id}>
                {name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-item">
          <label htmlFor="passengers-select">Number of Passengers:</label>
          <select
            id="passengers-select"
            value={numPassengers}
            onChange={(e) => setNumPassengers(Number(e.target.value))}
          >
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
              <option key={num} value={num}>{num}</option>
            ))}
          </select>
        </div>
      </div>

      {selectedHotel && (
        <div className="launch-add-row">
          <div className="rooms-column">
            <label>Choose Rooms:</label>
            <div className="rooms-list">
              {selectedRooms.map((capacity, index) => (
                <div key={index} className="room-container">
                  <label>Capacity:</label>
                  <select
                    value={capacity}
                    onChange={(e) =>
                      handleChangeRoomCapacity(index, e.target.value)
                    }
                  >
                    <option value="">Select Capacity</option>
                    {Object.keys(capacities).map((cap) => (
                      <option
                        key={cap}
                        value={cap}
                        disabled={capacities[cap] === 0 && cap !== capacity}
                      >
                        {cap}
                      </option>
                    ))}
                  </select>

                  <label>Quantity:</label>
                  <select
                    value={selectedRoomsQuantity[index] || ""}
                    onChange={(e) =>
                      handleChangeRoomQuantity(index, e.target.value)
                    }
                  >
                    <option value="">Select Quantity</option>
                    {capacity &&
                      Array.from({ length: capacities[capacity] }, (_, i) => i + 1).map(
                        (qty) => (
                          <option key={qty} value={qty}>{qty}</option>
                        )
                      )}
                  </select>

                  <button
                    className="remove-btn"
                    onClick={() => handleRemoveRoom(index)}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
            <button className="add-room-btn" onClick={handleAddRoom}>
              + Add Room
            </button>
          </div>

          <div>
            <div className="launch-column">
              <label htmlFor="launch-date">Choose Launch Date:</label>
              <select
                id="launch-date"
                value={launchDate || ""}
                onChange={(e) => setLaunchDate(e.target.value)}
              >
                <option value="">Select a Trip Date</option>
                {launchDates && Object.entries(launchDates).length > 0 ? (
                  Object.entries(launchDates).map(([tripId, dateTime]) => (
                    <option key={tripId} value={tripId}>
                      {new Date(dateTime).toLocaleString()}
                    </option>
                  ))
                ) : (
                  <option disabled>No trips available</option>
                )}
              </select>
            </div>

            <div className="launch-column">
              <label htmlFor="return-date">Choose Return Date:</label>
              <select
                id="return-date"
                value={returnDate || ""}
                onChange={(e) => setReturnDate(e.target.value)}
              >
                <option value="">Select a Return Date</option>
                {returnDates && Object.entries(returnDates).length > 0 ? (
                  Object.entries(returnDates).map(([returnTripId, dateTime]) => (
                    <option key={returnTripId} value={returnTripId}>
                      {new Date(dateTime).toLocaleString()}
                    </option>
                  ))
                ) : (
                  <option disabled>No trips available for return</option>
                )}
              </select>
            </div>
          </div>
        </div>
      )}

      {selectedHotel && selectedRooms.length > 0 && launchDate && (
        <div className="order-button-container">
          <button className="order-btn" onClick={handlePlaceOrder}>
            Place Order
          </button>
        </div>
      )}
    </div>
  );
};

export default OrderForm;
