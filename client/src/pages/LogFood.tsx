import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Plus, Trash2, X } from 'lucide-react';
import { useSearchFoodsQuery, useGetLogQuery, useAddLogEntryMutation, useDeleteLogEntryMutation } from '../store/apiSlice';
import '../styles/LogFood.css';

const mealTypes = ['breakfast', 'lunch', 'dinner', 'snack'];

const LogFood = () => {
  const [activeTab, setActiveTab] = useState('breakfast');
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [selectedFood, setSelectedFood] = useState<any>(null);
  const [quantity, setQuantity] = useState(100);

  const today = new Date().toISOString().split('T')[0];
  const { data: searchResults } = useSearchFoodsQuery(debouncedSearch, { skip: !debouncedSearch });
  const { data: log } = useGetLogQuery(today);
  const [addEntry] = useAddLogEntryMutation();
  const [deleteEntry] = useDeleteLogEntryMutation();

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search), 300);
    return () => clearTimeout(timer);
  }, [search]);

  const handleAdd = async () => {
    if (!selectedFood) return;
    await addEntry({
      date: today,
      mealType: activeTab,
      entry: { foodId: selectedFood._id, quantity }
    });
    setSelectedFood(null);
    setSearch('');
  };

  return (
    <div className="log-food-container">
      <div className="meal-tabs glass-card">
        {mealTypes.map(type => (
          <button 
            key={type}
            className={`tab-btn ${activeTab === type ? 'active' : ''}`}
            onClick={() => setActiveTab(type)}
          >
            {type.charAt(0).toUpperCase() + type.slice(1)}
          </button>
        ))}
      </div>

      <div className="search-section">
        <div className="search-bar glass-card">
          <Search size={20} className="search-icon" />
          <input 
            type="text" 
            placeholder="Search food (e.g. Idli, Chicken...)" 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="food-grid">
          {searchResults?.map((food: any) => (
            <motion.div 
              key={food._id}
              layoutId={food._id}
              onClick={() => setSelectedFood(food)}
              className="glass-card food-card"
            >
              <span className="food-emoji">{food.emoji}</span>
              <div className="food-info">
                <h4>{food.name}</h4>
                <p>{food.perServing.calories} kcal / {food.perServing.quantity}{food.perServing.unit}</p>
              </div>
              <Plus size={20} className="add-icon" />
            </motion.div>
          ))}
        </div>
      </div>

      <div className="current-log glass-card">
        <h3>Today's {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</h3>
        <div className="log-list">
          {log?.meals[activeTab]?.map((entry: any) => (
            <div key={entry._id} className="log-item">
              <span className="item-emoji">{entry.emoji}</span>
              <div className="item-info">
                <span className="item-name">{entry.foodName}</span>
                <span className="item-details">{entry.quantity}{entry.unit} • {entry.calories} kcal</span>
              </div>
              <button 
                className="delete-btn"
                onClick={() => deleteEntry({ date: today, mealType: activeTab, entryId: entry._id })}
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))}
          {!log?.meals[activeTab]?.length && <p className="empty-msg">No entries yet.</p>}
        </div>
      </div>

      <AnimatePresence>
        {selectedFood && (
          <div className="modal-overlay" onClick={() => setSelectedFood(null)}>
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="glass-card food-modal"
              onClick={e => e.stopPropagation()}
            >
              <button className="close-btn" onClick={() => setSelectedFood(null)}><X size={20}/></button>
              <span className="modal-emoji">{selectedFood.emoji}</span>
              <h2>{selectedFood.name}</h2>
              <p>{selectedFood.perServing.calories} kcal per {selectedFood.perServing.quantity}{selectedFood.perServing.unit}</p>
              
              <div className="quantity-input">
                <label>Quantity ({selectedFood.perServing.unit})</label>
                <input 
                  type="number" 
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                />
              </div>

              <button className="btn-primary" onClick={handleAdd}>Add to {activeTab}</button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LogFood;
