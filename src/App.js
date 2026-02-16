import { useState } from "react";
import "./styles.css";

const planets = [
  { id: 1, title: "Jupiter", color: "#c46a1e" },
  { id: 2, title: "Saturn", color: "#c46a1e" },
  { id: 3, title: "Uranus", color: "#c46a1e" },
  { id: 4, title: "Neptune", color: "#c46a1e" },
];

const moons = [
  { id: 1, planetId: 1, title: "Ganymede" },
  { id: 2, planetId: 1, title: "Callisto" },
  { id: 3, planetId: 1, title: "Io" },
  { id: 4, planetId: 1, title: "Europa" },
  { id: 5, planetId: 2, title: "Titan" },
  { id: 6, planetId: 2, title: "Rhea" },
  { id: 7, planetId: 2, title: "Iapetus" },
  { id: 8, planetId: 2, title: "Dione" },
  { id: 9, planetId: 3, title: "Titania" },
  { id: 10, planetId: 3, title: "Oberon" },
  { id: 11, planetId: 3, title: "Umbriel" },
  { id: 12, planetId: 3, title: "Ariel" },
  { id: 13, planetId: 3, title: "Miranda" },
  { id: 14, planetId: 4, title: "Triton" },
  { id: 15, planetId: 4, title: "Proteus" },
  { id: 16, planetId: 4, title: "Nereid" },
];

export default function App() {
  return (
    <div className="app">
      {planets.map((planet) => (
        <PlanetRow
          key={planet.id}
          planet={planet}
          moons={moons.filter((m) => m.planetId === planet.id)}
        />
      ))}
    </div>
  );
}

function PlanetRow({ planet, moons }) {
  const [selectedMoons, setSelectedMoons] = useState([]);

  const ringsCount = selectedMoons.length;
  const dynamicOffset = ringsCount * 20;

  const handleMoonClick = (moonId) => {
    setSelectedMoons((prev) =>
      prev.includes(moonId) ? prev : [...prev, moonId]
    );
  };

  return (
    <div className="row" style={{ paddingLeft: dynamicOffset }}>
      <Planet title={planet.title} rings={ringsCount} color={planet.color} />

      {moons.map((moon) => (
        <Moon
          key={moon.id}
          title={moon.title}
          color={planet.color}
          isActive={selectedMoons.includes(moon.id)}
          onClick={() => handleMoonClick(moon.id)}
        />
      ))}
    </div>
  );
}

function Planet({ title, rings, color }) {
  return (
    <div className="planet-wrapper">
      {[...Array(rings)].map((_, i) => (
        <div
          key={i}
          className="ring"
          style={{
            borderColor: color,
            width: 100 + 20 * (i + 1),
            height: 100 + 20 * (i + 1),
          }}
        />
      ))}

      <div className="planet">
        {title}
        {rings > 0 && (
          <span className="counter" style={{ color }}>
            {rings}
          </span>
        )}
      </div>
    </div>
  );
}

function Moon({ title, isActive, onClick, color }) {
  return (
    <div
      className="moon"
      style={{ background: isActive ? color : "#5b1aa6" }}
      onClick={onClick}
    >
      {title}
    </div>
  );
}
