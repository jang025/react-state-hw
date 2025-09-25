// src/App.jsx
// import ZombieCard from "./components/ZombieCard";
import "./App.css";
import { useState } from "react";

const zombies = [
  {
    id: 1,
    name: "Survivor",
    price: 12,
    strength: 6,
    agility: 4,
    img: "https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/0c2d6b.png",
  },
  {
    id: 2,
    name: "Scavenger",
    price: 10,
    strength: 5,
    agility: 5,
    img: "https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/033a16.png",
  },
  {
    id: 3,
    name: "Shadow",
    price: 18,
    strength: 7,
    agility: 8,
    img: "https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/262c36.png",
  },
  {
    id: 4,
    name: "Tracker",
    price: 14,
    strength: 7,
    agility: 6,
    img: "https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/3c1e70.png",
  },
  {
    id: 5,
    name: "Sharpshooter",
    price: 20,
    strength: 6,
    agility: 8,
    img: "https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/4b2900.png",
  },
  {
    id: 6,
    name: "Medic",
    price: 15,
    strength: 5,
    agility: 7,
    img: "https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/5a1e02.png",
  },
  {
    id: 7,
    name: "Engineer",
    price: 16,
    strength: 6,
    agility: 5,
    img: "https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/5e103e.png",
  },
  {
    id: 8,
    name: "Brawler",
    price: 11,
    strength: 8,
    agility: 3,
    img: "https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/67060c.png",
  },
  {
    id: 9,
    name: "Infiltrator",
    price: 17,
    strength: 5,
    agility: 9,
    img: "https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/ac3220.png",
  },
  {
    id: 10,
    name: "Leader",
    price: 22,
    strength: 7,
    agility: 6,
    img: "https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/e41f26.png",
  },
];

//! pure functions --> can exist outside of the react component
const calcTotal = (team) => {
  let strength = 0;
  let agility = 0;
  for (const item of team) {
    strength += item.strength;
    agility += item.agility;
  }
  return { strength, agility };
};
const App = () => {
  const [team, setTeam] = useState([]);
  const [money, setMoney] = useState(100);
  const [zombieFighters, setZombieFighters] = useState(zombies);

  const handleAddFighter = (zombieFighter) => {
    const newTeam = [...team]; // new state
    newTeam.push(zombieFighter);
    setTeam(newTeam);
    const newMoney = money - zombieFighter.price; // new state
    setMoney(newMoney);
    const newZombieFighters = zombieFighters.filter(
      (fighter) => fighter.id !== zombieFighter.id
    ); // new state
    setZombieFighters(newZombieFighters);
  };

  const handleRemoveFighter = (zombieFighter) => {
    console.log(zombieFighter);
    //! remove from team
    const newTeam = team.filter((fighter) => fighter.id !== zombieFighter.id); // new state
    setTeam(newTeam);
    //! add it back to the list of fighters
    const newZombieFighters = [...zombieFighters]; // new state
    newZombieFighters.push(zombieFighter);
    setZombieFighters(newZombieFighters);
    //! return back the money
    const newMoney = money + zombieFighter.price; // new state
    setMoney(newMoney);
  };

  const totalStrength = calcTotal(team).strength;
  const totalAgility = calcTotal(team).agility;

  return (
    <>
      <h1>Zombie Fighters</h1>
      <dl>
        <dt>Money</dt>
        <dd>{money}</dd>

        <dt>Total Strength</dt>
        <dd>{totalStrength}</dd>

        <dt>Team Agility</dt>
        <dd>{totalAgility}</dd>
      </dl>

      <h2>Team</h2>

      <ul>
        {team.map((zombieFighter) => (
          <li key={zombieFighter.id}>
            <img src={zombieFighter.img} alt="150x150" />
            <h3>{zombieFighter.name}</h3>
            <dl>
              <dt>Price</dt>
              <dd>{zombieFighter.price}</dd>

              <dt>Strength</dt>
              <dd>{zombieFighter.strength}</dd>

              <dt>Agility</dt>
              <dd>{zombieFighter.agility}</dd>
            </dl>
            <button
              type="button"
              onClick={() => handleRemoveFighter(zombieFighter)}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>

      <h2>Fighters</h2>

      <ul>
        {zombieFighters.map((zombieFighter) => (
          <li key={zombieFighter.id}>
            <img src={zombieFighter.img} alt="150x150" />
            <h3>{zombieFighter.name}</h3>
            <dl>
              <dt>Price</dt>
              <dd>{zombieFighter.price}</dd>

              <dt>Strength</dt>
              <dd>{zombieFighter.strength}</dd>

              <dt>Agility</dt>
              <dd>{zombieFighter.agility}</dd>
            </dl>
            <button
              type="button"
              onClick={() => handleAddFighter(zombieFighter)}
            >
              Add
            </button>
          </li>
        ))}
      </ul>
    </>
  );
};

export default App;

// return (
//   <>
//     <h1>Zombie Fighters</h1>
//     <dl>
//       <dt>Money</dt>
//       <dd>{money}</dd>

//       <dt>Total Strength</dt>
//       <dd>0</dd>

//       <dt>Team Agility</dt>
//       <dd>0</dd>
//     </dl>

//     <h2>Team</h2>
//     <section className="zombieCard">
//       {zombieFighters.map((zombieFighter) => (
//         <ZombieCard
//           key={zombieFighter.id}
//           name={zombieFighter.name}
//           price={zombieFighter.price}
//           strength={zombieFighter.strength}
//           agility={zombieFighter.agility}
//           img={zombieFighter.img}
//           selectZombie={zombieFighters} // pass down state
//           updateZombie={setZombieFighters} // pass down set state
//         />
//       ))}
//     </section>
//   </>
// );
