import React, { useEffect, useState } from "react";
import "../styles/Moderator.css";
import { fetchItems, approveItem, denyItem } from "../services/api";

export default function ModeratorDashboard() {
  const [pendingItems, setPendingItems] = useState([]);

  useEffect(() => {
    loadItems();
  }, []);

  const loadItems = async () => {
    try {
      const { data } = await fetchItems();
      setPendingItems(data); // assuming backend returns an array
    } catch (err) {
      console.error("Error fetching items:", err);
    }
  };

  const handleApprove = async (id) => {
    try {
      await approveItem(id);
      alert(`Item ${id} approved.`);
      loadItems(); // refresh list
    } catch (err) {
      console.error("Error approving item:", err);
    }
  };

  const handleDeny = async (id) => {
    try {
      await denyItem(id);
      alert(`Item ${id} denied.`);
      loadItems(); // refresh list
    } catch (err) {
      console.error("Error denying item:", err);
    }
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h2>Moderator Dashboard</h2>
        <p>Review and manage submitted items.</p>
      </header>

      <div id="pendingItems" className="item-list">
        {pendingItems.length === 0 ? (
          <div className="no-items-message">No pending items to review.</div>
        ) : (
          pendingItems.map((item) => (
            <div key={item.id} className="item-card">
              <img
                src={item.imageUrl}
                alt={item.itemName}
                className="item-image"
              />
              <div className="item-content">
                <h3>{item.itemName}</h3>
                <p>
                  <strong>Type:</strong> {item.itemType.toUpperCase()}
                </p>
                <p>
                  <strong>Location:</strong> {item.location}
                </p>
                <p className="description">{item.description}</p>
                <div className="moderator-actions">
                  <button
                    className="approve-btn"
                    onClick={() => handleApprove(item.id)}
                  >
                    Approve
                  </button>
                  <button
                    className="deny-btn"
                    onClick={() => handleDeny(item.id)}
                  >
                    Deny
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
