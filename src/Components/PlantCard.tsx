import React from 'react';
import type{ Plant } from '../types';

interface PlantCardProps {
  plant: Plant;
  onDelete: (id: number) => void;
}

const PlantCard: React.FC<PlantCardProps> = ({ plant, onDelete }) => {
  return (
    <div className="plant-detail-card">
      <div className="row">
        <div className="col-md-9">
          <h4 className="mb-1">
            {plant.name} <span className="text-muted fs-6 fw-normal">({plant.scientific})</span>
          </h4>
          <p className="text-muted mb-2 small">{plant.description}</p>
          
          <div className="mb-3">
            <span className="badge bg-secondary me-2">{plant.difficulty}</span>
            <span className="badge badge-yellow text-dark">{plant.rarity}</span>
          </div>

          <div className="d-flex gap-3 small">
            <div><span className="text-muted">Light</span><br/> ☀️ {plant.light}</div>
            <div><span className="text-muted">Water</span><br/> 💧 {plant.water}</div>
          </div>
        </div>

        <div className="col-md-3 text-end d-flex flex-column justify-content-between">
            <button className="btn btn-outline-primary btn-sm mb-2" 
              onClick={() => alert(`Viewing ${plant.name}`)}>View Details</button>
            <button className="btn btn-outline-danger btn-sm"
              onClick={() => onDelete(plant.id)}>Remove</button>
        </div>
      </div>
    </div>
  );
};

export default PlantCard;