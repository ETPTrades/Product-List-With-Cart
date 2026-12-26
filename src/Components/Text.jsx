const Text = ({ category, name, price }) => {
  return (
    <div className="text__description">
      <p className="text__category">{category}</p>
      <p className="text__item">{name}</p>
      <p className="text__price">{price}</p>
    </div>
  );
};
export default Text;

// THESE ARE PLACEHOLDER TEXTS
