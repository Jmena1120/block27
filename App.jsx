import { useState, useEffect } from "react";
import "./App.css";

export default function App() {
  // -------------------------------
  // State
  // -------------------------------
  const [guests, setGuests] = useState([]);
  const [selectedGuest, setSelectedGuest] = useState(null);

  // -------------------------------
  // Placeholder data (initial render)
  // -------------------------------
  useEffect(() => {
    const placeholderGuests = [
      {
        id: 1,
        name: "Alice Johnson",
        email: "alice@example.com",
        phone: "555-1234",
        bio: "Event coordinator with 5 years experience.",
        job: "Coordinator",
      },
      {
        id: 2,
        name: "Bob Smith",
        email: "bob@example.com",
        phone: "555-5678",
        bio: "Expert speaker in tech and innovation.",
        job: "Speaker",
      },
      {
        id: 3,
        name: "Cathy Lee",
        email: "cathy@example.com",
        phone: "555-9012",
        bio: "Marketing manager and event organizer.",
        job: "Manager",
      },
    ];

    setGuests(placeholderGuests);
  }, []);

  // -------------------------------
  // Optional: Fetch guests from API
  // -------------------------------
  /*
  useEffect(() => {
    async function fetchGuests() {
      try {
        const res = await fetch("https://fsa-crud-2aa9294fe819.herokuapp.com/api/guests");
        if (!res.ok) throw new Error("Failed to fetch guests");
        const data = await res.json();
        setGuests(data);
      } catch (err) {
        console.error(err);
      }
    }

    fetchGuests();
  }, []);
  */

  // -------------------------------
  // Components
  // -------------------------------

  function GuestList() {
    return (
      <ul className="guest-list">
        {guests.map((guest) => (
          <li
            key={guest.id}
            className={selectedGuest?.id === guest.id ? "selected" : ""}
            onClick={() => setSelectedGuest(guest)}
          >
            <strong>{guest.name}</strong> — {guest.email}
          </li>
        ))}
      </ul>
    );
  }

  function GuestDetails() {
    if (!selectedGuest) return null;

    const { name, email, phone, bio, job } = selectedGuest;

    return (
      <div className="guest-details">
        <h2>{name}</h2>
        <p><strong>Email:</strong> {email}</p>
        <p><strong>Phone:</strong> {phone}</p>
        <p><strong>Job:</strong> {job}</p>
        <p><strong>Bio:</strong> {bio}</p>
        <button onClick={() => setSelectedGuest(null)}>Back</button>
      </div>
    );
  }

  // -------------------------------
  // Render
  // -------------------------------
  return (
    <div className="app-container">
      <h1>Guest Viewer</h1>
      <div className="main-content">
        {!selectedGuest && <GuestList />}
        {selectedGuest && <GuestDetails />}
      </div>
    </div>
  );
}
