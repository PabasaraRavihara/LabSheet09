import React, { useState } from 'react';
import type{ Plant } from '../types';

interface PlantFormProps {
  onAdd: (plant: Omit<Plant, 'id'>) => void;
}

const PlantForm: React.FC<PlantFormProps> = ({ onAdd }) => {
  const initialState = {
    name: '', scientific: '', difficulty: 'Easy',
    light: 'Medium', water: 'Moderate', rarity: 'Common', description: ''
  };
  const [form, setForm] = useState(initialState);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name) return alert("Plant name is required");
    onAdd(form);
    setForm(initialState); // Reset form
  };

  return (
    <div className="card mb-4">
      <div className="card-header bg-white">Add New Plant</div>
      <div className="card-body">
        <form onSubmit={handleSubmit}>
          <div className="row mb-3">
            <div className="col-md-6">
              <label className="form-label small text-muted">Plant name</label>
              <input type="text" className="form-control" value={form.name} 
                onChange={e => setForm({...form, name: e.target.value})} />
            </div>
            <div className="col-md-6">
              <label className="form-label small text-muted">Scientific name</label>
              <input type="text" className="form-control" value={form.scientific}
                onChange={e => setForm({...form, scientific: e.target.value})} />
            </div>
          </div>

          <div className="row mb-3">
            <div className="col-md-4">
              <select className="form-select" value={form.difficulty}
                onChange={e => setForm({...form, difficulty: e.target.value})}>
                <option>Easy</option><option>Medium</option><option>Hard</option>
              </select>
            </div>
            <div className="col-md-4">
              <select className="form-select" value={form.light}
                onChange={e => setForm({...form, light: e.target.value})}>
                <option>Low</option><option>Medium</option><option>Bright</option>
              </select>
            </div>
            <div className="col-md-4">
              <select className="form-select" value={form.water}
                onChange={e => setForm({...form, water: e.target.value})}>
                <option>Low</option><option>Moderate</option><option>Frequent</option>
              </select>
            </div>
          </div>

          <div className="mb-3">
             <select className="form-select" value={form.rarity}
                onChange={e => setForm({...form, rarity: e.target.value})}>
                <option>Common</option><option>Uncommon</option><option>Rare</option>
              </select>
          </div>

          <div className="mb-3">
            <textarea className="form-control" placeholder="Short description" rows={2}
              value={form.description} onChange={e => setForm({...form, description: e.target.value})}>
            </textarea>
          </div>

          <button type="submit" className="btn btn-primary me-2">Add Plant</button>
          <button type="button" className="btn btn-outline-secondary" onClick={() => setForm(initialState)}>Clear</button>
        </form>
      </div>
    </div>
  );
};

export default PlantForm;