// TODO: 1.
//       - render an item
//       - show name
//       - show price
//       - show count
//       - calculate and show amount
// -------------------------
//       2.
//       - call "onIncrement"
//       - call "onDecrement"
//       - call "onDelete"

import { memo, useState } from "react";

const Item = ({ item, increment, decrement, onDelete }) => {
  // TODO: don't delete this console.log!
  console.log(`render item ${item?.id}`);
  const [countValue, setCountValue] = useState(item.count);

  return (
    <div className="cart-item">
      <div className="details-wrapper">
        {/* TODO: show name */}
        <span className="name">{item.name}</span>
        <span>
          {/* TODO: show price */}
          price: <span className="price">{item.price}</span>
        </span>
      </div>

      <dl className="counter-wrapper">
        <dt>count</dt>
        <dd>
          {/* TODO: call onDecrement */}
          <button className="decrement" onClick={() => {
            decrement(item.id, countValue);
            setCountValue(decrement(item.id, countValue))
          }}>
            -
          </button>
          {/* TODO: show count */}
          <span className="count">{item.count}</span>
          {/* TODO: call onIncrement */}
          <button className="increment" onClick={() => {
            increment(item.id, countValue)
            setCountValue(increment(item.id, countValue))
          }}>
            +
          </button>
        </dd>
      </dl>

      <div className="amount-wrapper">
        <span className="label">amount:</span>
        {/* TODO: calculate and show amount */}
        <span className="amount">{item.count * item.price}</span>
      </div>

      {/* TODO: call onDeleteItem */}
      <button className="delete-item" onClick={() => onDelete(item.id)}>
        x
      </button>
    </div>
  );
};

export default memo(Item);
