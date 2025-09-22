import { StrictMode } from 'react';
import Shoppinglist from './Components/ShoppingList.jsx';
import ProductList from './Components/ProductList.jsx';
import Menucategory from './Components/MenuCategories.jsx';
import BookList from './BookList.jsx';
import AnimalList from './AnimalFilter.jsx';
import StudentGroups from './Components/StudentGroups.jsx';
import MessageList from './Components/MessageList.jsx';

//Excercise 1: Shopping list
function ShoppingApp() {
  return (
    <div>
      <h2>My Shopping List</h2>
      <Shoppinglist />
    </div>
  );
}


//Excercise 2: Product list
function ProductApp() {
  return (
    <div>
      <h2>Product List</h2>
      <ProductList />
    </div>
  );
}


//Excercise 3: Menu Categories
function MenuApp() {
  const menu = [
    { category: "Fruits", items: ["Apple", "Banana", "Orange"] },
    { category: "Vegetables", items: ["Carrot", "Spinach"] }
  ];

  return (
    <div>
      <h2>Menu</h2>
      {menu.map((section, index) => (
        <Menucategory
          key={index}
          category={section.category}
          items={section.items}
        />
      ))}
    </div>
  );
}

//Excercise 4: Book List
function BookApp() {
  return (
    <div>
      <h2>Programming Books</h2>
      <BookList />
    </div>
  );
}


//Excercise 5: Animal Filter
function AnimalApp() {
  return (
    <div>
      <h2>Animals Starting with "E"</h2>
      <AnimalList />
    </div>
  );
}


//Excercise 6: Student Groups
function StudentApp() {
  return (
    <div>
      <h2>Students Grouped by Grade</h2>
      <StudentGroups />
    </div>
  );
}


//Excercise 7: Message List
function MessageApp() {
  return (
    <div>
      <h2>Messages</h2>
      <MessageList />
    </div>
  );
}



export default ShoppingApp;
export { ProductApp };
export { MenuApp };
export { BookApp };
export { AnimalApp };
export { StudentApp };
export { MessageApp };