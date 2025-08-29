
import React from 'react';
import type { LocationOption } from '../types';

interface LocationSelectorProps {
  options: LocationOption[];
  selectedOption: LocationOption | null;
  onSelect: (option: LocationOption) => void;
}

export const LocationSelector: React.FC<LocationSelectorProps> = ({ options, selectedOption, onSelect }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
      {options.map((option) => (
        <button
          key={option.id}
          onClick={() => onSelect(option)}
          className={`p-4 rounded-lg text-left transition-all duration-300 transform hover:scale-105 ${
            selectedOption?.id === option.id
              ? 'bg-purple-600 shadow-lg ring-2 ring-purple-400'
              : 'bg-gray-700 hover:bg-gray-600'
          }`}
        >
          <h3 className="font-semibold text-lg text-white">{option.name}</h3>
          <p className="text-sm text-gray-300">{option.description}</p>
        </button>
      ))}
    </div>
  );
};
