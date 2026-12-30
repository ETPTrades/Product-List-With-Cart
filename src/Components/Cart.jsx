const Cart = () => {
  return (
    <div className="cart-container">
      <h1 className="cart__header">Your Cart ()</h1>
      <div className="cart__flex">
        <img
          className="cart-image"
          src="../assets/images/illustration-empty-cart.svg"
          alt=""
        />
        <p className="cart__message">Your added items will appear here</p>
      </div>
    </div>
  );
};
export default Cart;
