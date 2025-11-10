const ZombieFighterList = ({ fighter, buttonLabel, handleClick }) => {
  const { name, price, strength, agility, img } = fighter;

  return (
    <li>
      <img src={img} alt={name} />
      <h3>{name}</h3>
      <p>Price: {price}</p>
      <p>Strength: {strength}</p>
      <p>Agility: {agility}</p>
      <button onClick={() => handleClick(fighter)}>{buttonLabel}</button>
    </li>
  );
};

export default ZombieFighterList;
