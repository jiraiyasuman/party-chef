import React, { useState } from 'react';
import data from '../data/dishes.json';
import DishCard from '../components/DishCard';
import Tabs from '../components/Tabs';
import SearchBar from '../components/SearchBar';
import FilterToggle from '../components/FilterToggle';
import DishSummary from '../components/DishSummary';

const MenuPage = () => {
    const [selectedMeal, setSelectedMeal] = useState('MAIN COURSE');
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedDishes, setSelectedDishes] = useState([]);
    const [vegOnly, setVegOnly] = useState(false);
    const [nonVegOnly, setNonVegOnly] = useState(false);

    const toggleDish = (dish) => {
        setSelectedDishes((prev) =>
            prev.find((d) => d.id === dish.id)
                ? prev.filter((d) => d.id !== dish.id)
                : [...prev, dish]
        );
    };

    const filtered = data.filter((dish) => {
        return (
            dish.mealType === selectedMeal &&
            dish.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
            (!vegOnly || dish.type === 'VEG') &&
            (!nonVegOnly || dish.type === 'NON_VEG')
        );
    });

    return (
        <div className="p-4">
            <SearchBar value={searchQuery} onChange={setSearchQuery} />
            <Tabs selected={selectedMeal} onChange={setSelectedMeal} counts={{}} />
            <FilterToggle vegOnly={vegOnly} setVegOnly={setVegOnly} nonVegOnly={nonVegOnly} setNonVegOnly={setNonVegOnly} />
            <div className="grid gap-4 mt-4">
                {filtered.map((dish) => (
                    <DishCard key={dish.id} dish={dish} isSelected={selectedDishes.some(d => d.id === dish.id)} onToggle={toggleDish} />
                ))}
            </div>
            <DishSummary counts={{ total: selectedDishes.length }} />
        </div>
    );
};

export default MenuPage;
