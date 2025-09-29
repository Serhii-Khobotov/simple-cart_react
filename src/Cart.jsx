import Title from "./Title";
import ItemList from "./ItemList";
import TotalAmount from "./TotalAmount";
import { useCallback, useState } from "react";

// TODO: - finish the Shopping Cart.
// 1.  pass the items to the components and render them.
//     Use API response example (mocked data) (initialState array).
//  - calculate the amount for each item
// ----------------------------------------
// 2.  - implement a "onIncrement" function
//     - implement a "onDecrement" function
//     - implement a "onDelete" function
//     - pass the functons to the components
//
//     The user should be able:
//     - to change the count for each item
//     - to remove items from the array
// ---------------------------------------
// 3. Count total cart amount.
// ---------------------------------------
// 4*. Fetch items from API.
//      Use the following CRUD API
//      https://640f0073cde47f68db3e614c.mockapi.io/api/v1/cart
// ---------------------------
// 5*. Optimize rendering.

// API response example (mocked data)
const initialState = [
  { id: 1, price: 4700, name: "Printer", count: 1 },
  { id: 2, price: 3800, name: "Motherboard", count: 1 },
  { id: 3, price: 500, name: "Mouse", count: 1 },
];

const Cart = () => {
  const [items, setItems] = useState(initialState);
  // items.map(item => console.log(item.count))

  const onDelete = useCallback((itemId) => {
    setItems(prev => prev.filter((item) => item.id !== itemId));
  }, [items]);

  const onIncrement = useCallback((itemId, value) => {
    value += 1;
    setItems(prev => prev.map(item =>
      item.id === itemId ? { ...item, count: value } : item,
    ));

    return value;
  }, [items]);

  const onDecrement = useCallback((itemId, value) => {
    if (value > 1) {
      value -= 1;
    }
    else {
      return value
    }
    setItems(prev => prev.map(item =>
      item.id === itemId ? { ...item, count: value } : item,
    ))

    return value;
  }, [items]);

  return (
    <div className="cart">
      <Title />

      {/* TODO: pass the items
          and functions to the component */}
      <ItemList
        items={items}
        onDelete={onDelete}
        increment={onIncrement}
        decrement={onDecrement}
      />

      {/* TODO: pass the items to the component */}
      <TotalAmount items={items} />
    </div>
  );
};

export default Cart;
