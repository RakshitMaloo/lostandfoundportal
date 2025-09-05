import React, { useEffect, useState } from "react";
import { fetchPublicItems } from "../services/api";

export default function PublicList() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    loadItems();
  }, []);

  const loadItems = async () => {
    try {
      const { data } = await fetchPublicItems();
      setItems(data);
    } catch (err) {
      console.error("Error loading public items:", err);
    }
  };

  return (
    <div className="container">
      <h2>Browse Lost & Found Items</h2>
      {items.length === 0 ? (
        <p>No items available right now.</p>
      ) : (
        <div className="feature-grid">
          {items.map((item) => (
            <div key={item.id} className="feature-card">
              <h3>{item.itemName}</h3>
              <p>
                <strong>Type:</strong> {item.itemType}
              </p>
              <p>
                <strong>Location:</strong> {item.location}
              </p>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
