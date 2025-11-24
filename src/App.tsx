import React, { useState, useMemo } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

import Header from './Components/Header';
import Banner from './Components/Banner';
import Footer from './Components/Footer';
import PlantList from './Components/PlantList';
import PlantCard from './Components/PlantCard';
import PlantForm from './Components/PlantForm';
import PeopleDropdown from './Components/PeopleDropdown';
import type{ Plant, User } from './types';

// Initial Dummy Data
const initialPlants: Plant[] = [
  { id: 1, name: "Monstera Deliciosa", scientific: "Monstera deliciosa", difficulty: "Medium", light: "Bright", water: "Moderate", rarity: "Uncommon", description: "Known for its iconic split leaves and tropical look." },
  { id: 2, name: "Snake Plant", scientific: "Sansevieria trifasciata", difficulty: "Easy", light: "Low", water: "Low", rarity: "Common", description: "Very hardy plant with upright leaves." }
];

const App: React.FC = () => {
  const [plants, setPlants] = useState<Plant[]>(initialPlants);
  const [selectedPlant, setSelectedPlant] = useState<Plant | null>(initialPlants[0]);
  const [searchTerm, setSearchTerm] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState('All');
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  // Task 8: Filtering logic [cite: 86]
  const filteredPlants = useMemo(() => {
    return plants.filter(plant => {
      const matchesSearch = plant.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesDiff = difficultyFilter === 'All' || plant.difficulty === difficultyFilter;
      return matchesSearch && matchesDiff;
    });
  }, [plants, searchTerm, difficultyFilter]);

  const handleAdd = (newPlant: Omit<Plant, 'id'>) => {
    const plant = { ...newPlant, id: Date.now() };
    setPlants([...plants, plant]);
  };

  const handleDelete = (id: number) => {
    setPlants(plants.filter(p => p.id !== id));
    if (selectedPlant?.id === id) setSelectedPlant(null);
  };

  const handleReset = () => {
    setSearchTerm('');
    setDifficultyFilter('All');
  };

  return (
    <>
      <Header />
      <div className="container">
        <Banner>
          <h2 className="fw-bold">Welcome to Your Mini Nursery</h2>
          <p className="text-muted">Manage your plant collection efficiently and effortlessly.</p>
        </Banner>

        <div className="row">
          {/* LEFT COLUMN */}
          <div className="col-md-4">
            {/* Search */}
            <div className="mb-3">
              <label className="form-label text-muted small">Search plants</label>
              <input type="text" className="form-control" placeholder="Search..." 
                value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
            </div>

            {/* Plant List */}
            <PlantList 
              plants={filteredPlants} 
              selectedId={selectedPlant?.id || null} 
              onSelect={setSelectedPlant} 
            />

            {/* People Dropdown */}
            <PeopleDropdown onSelect={setSelectedUser} />

            {/* Difficulty Filter */}
            <div className="mb-3 mt-4">
               <select className="form-select" value={difficultyFilter} 
                 onChange={e => setDifficultyFilter(e.target.value)}>
                 <option value="All">All</option>
                 <option value="Easy">Easy</option>
                 <option value="Medium">Medium</option>
                 <option value="Hard">Hard</option>
               </select>
            </div>
            
            <button className="btn btn-secondary w-100" onClick={handleReset}>
              Reset Filters
            </button>
          </div>

          {/* RIGHT COLUMN */}
          <div className="col-md-8">
            <PlantForm onAdd={handleAdd} />
            
            {selectedPlant && (
              <PlantCard plant={selectedPlant} onDelete={handleDelete} />
            )}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default App;