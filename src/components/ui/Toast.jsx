import "./Toast.css";

// Short status message pinned to the bottom of the screen.
const Toast = ({ message }) =>
  message ? (
    <div className="ui-toast" role="status">
      {message}
    </div>
  ) : null;

export default Toast;
