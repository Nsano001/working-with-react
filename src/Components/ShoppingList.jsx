// src/ShoppingList.jsx
function Shoppinglist() {
  const shoppingList = ["Milk", "Bread", "Eggs", "Cheese", "Butter"];

  return (
    <ul>
      {shoppingList.map((item, index) => (
        <li
          key={index}
          style={{
            textDecoration: item === "Eggs" ? "line-through" : "none",
            marginTop: "0px",
            marginBottom: "0px",
            fontSize: "20px",
          }}
        >
          {item}
        </li>
      ))}
    </ul>
  );
}


export default Shoppinglist;