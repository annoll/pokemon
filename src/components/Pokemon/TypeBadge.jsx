import Chip from "../ui/Chip";
import { typeColors } from "../../utils/typeColors";

const TypeBadge = ({ type }) => (
  <Chip color={typeColors[type] || "#777"}>{type}</Chip>
);

export default TypeBadge;
