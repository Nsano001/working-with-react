// src/MenuCategory.jsx
function Menucategory({ category, items }) {
  return (
    <div>
      <h3>{category}</h3>
      <ul>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default Menucategory;