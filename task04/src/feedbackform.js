import React, { useState } from "react";

export default function FeedbackForm() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e) {
    e.preventDefault(); // stopping the page refresh

    
    if (name === "" || message === "")
    {
      alert("Please fill in both fields!");
      return;
    }

    console.log("Name:", name);
    console.log("Feedback:", message);

    alert("Form submitted successfully!");


    setName("");
    setMessage("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Feedback Form</h2>

      <label>Name:</label><br />
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      /><br /><br />

      <label>Message:</label><br />
      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      ></textarea><br /><br />

      <button type="submit">Submit</button>
    </form>
  );
}
