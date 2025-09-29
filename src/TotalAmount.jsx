const TotalAmount = ({ items = [] }) => {
  // TODO: calculate ans show the total amount
  const updatedItems = items.map(item => 
     ({ ...item, amount: item.count * item.price })
  )

  // console.log(updatedItems)

  return <h2>
    Total amount: {updatedItems.reduce((sum, item) => sum + item.amount, 0)}
  </h2>;
};

export default TotalAmount;
