import Button from "./Button.jsx";
import Text from "./Text.jsx";
const Product = ({ image, name, category, price }) => {
  return (
    <>
      <picture>
        <source
          srcSet={image.tablet}
          media="(min-width: 500px) and (max-width: 900px)"
        />
        <source
          srcSet={image.desktop}
          media="(min-width: 901px) and (max-width: 1140px)"
        />
        <img src={image.mobile} alt="" />
      </picture>
      <Button />
      <Text category={category} name={name} price={price} />
    </>
  );
};
export default Product;
