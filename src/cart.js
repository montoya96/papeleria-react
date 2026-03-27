function Cart({ cartItems }) {
  return (
    <div>
      <h2>Carrito</h2>
      <ul>
        {cartItems.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}