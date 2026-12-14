import ToggleChips from "../ui/ToggleChips";
import { GENERATIONS } from "../../data/generations";

const OPTIONS = [
  { value: null, label: "All" },
  ...GENERATIONS.map((gen) => ({
    value: gen.id,
    label: gen.region,
    title: `Generation ${gen.id}: #${gen.start} to #${gen.end}`,
  })),
];

// Filter the list by generation. null means "All".
const GenerationTabs = ({ selected, onSelect }) => (
  <ToggleChips
    options={OPTIONS}
    selected={selected}
    onSelect={onSelect}
    label="Filter by generation"
  />
);

export default GenerationTabs;
