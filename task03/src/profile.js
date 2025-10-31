import { useState } from "react";

export default function Profile()
 {
 
  const [showDetails, setShowDetails] = useState(false);
  const [theme, setTheme] = useState("light");

  const user = {
    name: "Khuzema",
    description: "I am learning React. This is my profile component."
  };

  function toggleDetails() {
    if (showDetails === true) {
      setShowDetails(false);
    } else {
      setShowDetails(true);
    }
  }

  function LightTheme() {
    if (theme !== "light") {
      setTheme("light");
    }
  }

  function DarkTheme() {
    if (theme !== "dark") {
      setTheme("dark");
    }
  }


  let backgroundColor;
  let textColor;

  if (theme === "light") 
    {
    backgroundColor = "white";
    textColor = "black";
    } 
  else 
    {
    backgroundColor = "black";
    textColor = "white";
    }

  return (
    <div style={{ backgroundColor: backgroundColor, color: textColor, padding: "10px" }}>
      <h2>Profile Component</h2>

      <p>Name: {user.name}</p>

      {showDetails && <p>{user.description}</p>}

      <button onClick={toggleDetails}>
        {showDetails && "Hide Details"}
        {!showDetails && "Show Details"}
      </button>

      <br /><br />

      <button onClick={LightTheme}>Light Mode</button>
      <button onClick={DarkTheme}>Dark Mode</button>
    </div>
  )
}
