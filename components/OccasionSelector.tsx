
import React from 'react';
import type { OccasionOption } from '../types';

interface OccasionSelectorProps {
  options: OccasionOption[];
  selectedOption: OccasionOption | null;
  onSelect: (option: OccasionOption | null) => void;
}

export const OccasionSelector: React.FC<OccasionSelectorProps> = ({ options, selectedOption, onSelect }) => {
  const handleSelectionChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedId = event.target.value;
    if (selectedId === "") {
        onSelect(null);
        return;
    }
    const option = options.find(o => o.id === selectedId) || null;
    onSelect(option);
  };
  
  return (
    <div className="w-full">
      <select
        id="occasion-select"
        aria-label="Select an occasion"
        value={selectedOption?.id || ""}
        onChange={handleSelectionChange}
        className="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-3 focus:ring-purple-500 focus:border-purple-500 transition"
      >
        <option value="">-- No specific occasion --</option>
        {options.map((option) => (
          <option key={option.id} value={option.id}>
            {option.name}
          </option>
        ))}
      </select>
    </div>
  );
};
