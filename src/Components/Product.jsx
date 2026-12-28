import Button from "./Button.jsx";
import Text from "./Text.jsx";
const Product = ({ image, name, category, price }) => {
  return (
    <div className="product-container">
      <div className="product__wrapper">
        <picture>
          <source
            srcSet={image.tablet}
            media="(min-width: 768px) and (max-width: 900px)"
          />
          <source
            srcSet={image.desktop}
            media="(min-width: 901px) and (max-width: 1140px)"
          />
          <img className="product-image" src={image.mobile} alt="" />
        </picture>
        <Button />
      </div>
      <Text category={category} name={name} price={price} />
    </div>
  );
};
export default Product;
