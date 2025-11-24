import React from 'react';
import type{ Plant } from '../types';

interface PlantListProps {
  plants: Plant[];
  selectedId: number | null;
  onSelect: (plant: Plant) => void;
}

const PlantList: React.FC<PlantListProps> = ({ plants, selectedId, onSelect }) => {
  return (
    <div className="list-group mb-3">
      {plants.map((plant) => (
        <button
          key={plant.id}
          type="button"
          className={`list-group-item list-group-item-action ${selectedId === plant.id ? 'active' : ''}`}
          onClick={() => onSelect(plant)}
        >
          <div className="d-flex w-100 justify-content-between">
            <h5 className="mb-1">{plant.name}</h5>
          </div>
          {/* Displaying badges in list as per screenshot styling */}
          <small className={selectedId === plant.id ? 'text-white' : 'text-muted'}>
            {plant.scientific}
          </small>
          {selectedId === plant.id && (
             <div className="mt-1">
                <span className="badge bg-secondary me-1">{plant.difficulty}</span>
                <span className="badge bg-info text-dark">{plant.rarity}</span>
             </div>
          )}
        </button>
      ))}
    </div>
  );
};

export default PlantList;