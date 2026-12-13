import "./Button.css";

// variant: "primary" | "secondary" | "ghost"
const Button = ({
  variant = "secondary",
  type = "button",
  className = "",
  children,
  ...rest
}) => (
  <button
    type={type}
    className={`ui-button ui-button--${variant} ${className}`.trim()}
    {...rest}
  >
    {children}
  </button>
);

export default Button;
