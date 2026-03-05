import React from 'react'

import  { useState } from "react";

export default function CircleBoard() {
  const [circles, setCircles] = useState([]);

  const getRandom = (min, max) => {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  };

  const isIntersecting = (c1, c2) => {
    const dx = c1.x - c2.x;
    const dy = c1.y - c2.y;
    const distance = Math.sqrt(dx * dx + dy * dy);
    return distance < c1.radius + c2.radius;
  };

  const handleClick = (e) => {
    let updated = [...circles];

    // If already 2 → reset
    if (updated.length === 2) {
      updated = [];
    }

    const radius = getRandom(10, 100);

    const newCircle = {
      x: e.clientX,
      y: e.clientY,
      radius,
    };

    updated.push(newCircle);
    setCircles(updated);

    if (updated.length === 2) {
      console.log(
        "Intersecting:",
        isIntersecting(updated[0], updated[1])
      );
    }
  };

  return (
    <div
      onClick={handleClick}
      className="h-screen relative bg-gray-100"
    >
      {circles.map((circle, index) => (
        <div
          key={index}
          className="absolute border-2 border-red-500 rounded-full"
          style={{
            width: circle.radius * 2,
            height: circle.radius * 2,
            left: circle.x - circle.radius,
            top: circle.y - circle.radius,
          }}
        />
      ))}
    </div>
  );
}