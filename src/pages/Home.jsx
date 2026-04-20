import { useState } from "react";
import extensionsData from "/src/data/data.jsx";
import Card from "../components/Card";

function Home() {
  // State to store all eaxtensions (mutable list)
  const [extensions, setExtensions] = useState(extensionsData);

  // State to track which filter is active: "all", "active", or "inactive"
  const [filter, setFilter] = useState("all");

  // Toggle the isActive state of a specific extension by id
  function handleToggle(id) {
    const updated = extensions.map((item) =>
      item.id === id ? { ...item, isActive: !item.isActive } : item,
    );

    setExtensions(updated);
  }

  // Remove an extension completely from the list by id
  function handleRemove(id) {
    const filtered = extensions.filter((item) => item.id !== id);
    setExtensions(filtered);
  }

  // Apply filtering logic based on selected filter state
  const filteredExtensions = extensions.filter((item) => {
    if (filter === "active") return item.isActive;
    if (filter === "inactive") return !item.isActive;
    return true; // "all" shows everything
  });

  return (
    <div className="container">
      {/* HEADER SECTION */}
      <div className="header">
        <img src="/assets/images/logo.svg" />
        {/* Settings button (icon placeholder) */}
        <div className="icon-btn">⚙️</div>
      </div>

      {/* FILTER BUTTONS */}
      <div className="filters">
        {/* Show all extensions */}
        <button
          className={`pill ${filter === "all" ? "active" : ""}`}
          onClick={() => setFilter("all")}
        >
          All
        </button>

        {/* Show only active extensions */}
        <button
          className={`pill ${filter === "active" ? "active" : ""}`}
          onClick={() => setFilter("active")}
        >
          Active
        </button>

        {/* Show only inactive extensions */}
        <button
          className={`pill ${filter === "inactive" ? "active" : ""}`}
          onClick={() => setFilter("inactive")}
        >
          Inactive
        </button>
      </div>

      {/* GRID CONTAINER FOR CARDS */}
      <div className="grid">
        {/* Render filtered extensions as cards */}
        {filteredExtensions.map((item) => (
          <Card
            key={item.id} // Unique React key for list rendering
            data={item} // Pass extension data to Card
            onToggle={handleToggle} // Function to toggle active state
            onRemove={handleRemove} // Function to remove card
          />
        ))}
      </div>
    </div>
  );
}

export default Home;
