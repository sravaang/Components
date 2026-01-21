import { useState } from "react";
const panels = [
  {
    id: 1,
    name: "Explore the World",
    link: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
  },
  {
    id: 2,
    name: "Wild Forest",
    link: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e",
  },
  {
    id: 3,
    name: "Sunny Beach",
    link: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
  },
  {
    id: 4,
    name: "City Nights",
    link: "https://images.unsplash.com/photo-1499346030926-9a72daac6c63",
  },
  {
    id: 5,
    name: "Mountain Peaks",
    link: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b",
  },
];

export default function ExpandingCards() {
  const [active, setActive] = useState(0);
  return (
    <div className="container">
      {panels.map((panel) => (
        <Card panel={panel} active={active} setActive={setActive} />
      ))}
    </div>
  );
}

function Card({ panel, active, setActive }) {
  const { link, id, name } = panel;
  return (
    <div
      className={`panel ${active === id ? "active" : ""}`}
      style={{
        backgroundImage: `url(${link})`,
      }}
      onClick={() => setActive(id)}
    >
      <h3>{name}</h3>
    </div>
  );
}
