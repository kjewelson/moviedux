import React from "react";
import "../styles.css";

export default function Header() {
  return (
    <div className="header">
      <img className="logo" src="logo.png" alt="Moviedux Logo" />
      <h2 className="app-subtitle">
        It's time for popcorn! Find your favorite movies here.
      </h2>
    </div>
  );
}
