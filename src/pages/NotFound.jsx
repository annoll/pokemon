import { Link } from "react-router";
import EmptyState from "../components/ui/EmptyState";

const NotFound = () => (
  <div className="app-main">
    <div className="app-search">
      <EmptyState>That Pokemon could not be found.</EmptyState>
      <Link to="/" viewTransition>
        Back to all Pokemon
      </Link>
    </div>
  </div>
);

export default NotFound;
