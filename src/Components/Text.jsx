const Text = ({ name, category, price }) => {
  return (
    <div className="text-description">
      <p className="text__category">{category}</p>
      <p className="text__item">{name}</p>
      <p className="text__price">{price}</p>
    </div>
  );
};
export default Text;

// THESE ARE PLACEHOLDER TEXTS
