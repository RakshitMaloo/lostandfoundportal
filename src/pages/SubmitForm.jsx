import React, { useState } from "react";
import { reportItem } from "../services/api";

export default function SubmitForm() {
  const [formData, setFormData] = useState({
    itemName: "",
    itemType: "lost",
    location: "",
    description: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await reportItem(formData);
      alert("Item submitted successfully!");
      setFormData({ itemName: "", itemType: "lost", location: "", description: "" });
    } catch (err) {
      console.error("Error submitting item:", err);
      alert("Failed to submit item.");
    }
  };

  return (
    <div className="container">
      <h2>Report a Lost or Found Item</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="itemName"
          placeholder="Item Name"
          value={formData.itemName}
          onChange={handleChange}
          required
        />
        <select
          name="itemType"
          value={formData.itemType}
          onChange={handleChange}
        >
          <option value="lost">Lost</option>
          <option value="found">Found</option>
        </select>
        <input
          type="text"
          name="location"
          placeholder="Location"
          value={formData.location}
          onChange={handleChange}
          required
        />
        <textarea
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
          required
        />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}
