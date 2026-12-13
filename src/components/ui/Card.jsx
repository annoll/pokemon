import "./Card.css";

// "as" lets a card render as another element, e.g. <Card as="article">.
const Card = ({ as = "div", className = "", children, ...rest }) => {
  const Tag = as;
  return (
    <Tag className={`ui-card ${className}`.trim()} {...rest}>
      {children}
    </Tag>
  );
};

export default Card;
