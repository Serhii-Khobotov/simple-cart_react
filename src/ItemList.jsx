import Item from "./Item";

// TODO: - render the items list
//       - pass the necessary props to the Item component
const ItemList = ({ items = [], increment, decrement, onDelete, updateItems }) => {
  return (
    <div className="item-list">
      {items.map((item) => (
        <Item
          key={item.id}
          item={item}
          increment={increment}
          decrement={decrement}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default ItemList;
