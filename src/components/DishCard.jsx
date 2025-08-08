import { Link } from 'react-router-dom';

const DishCard = ({ dish, isSelected, onToggle }) => (
    <div className="border p-4 rounded flex items-center gap-4">
        <img src={dish.image} alt={dish.name} className="w-20 h-20 object-cover rounded" />
        <div className="flex-1">
            <h3 className="font-bold">{dish.name}</h3>
            <p className="text-sm text-gray-500">{dish.description}</p>
            <div className="mt-2 flex gap-4">
                <button onClick={() => onToggle(dish)} className="text-white px-3 py-1 rounded bg-orange-500">
                    {isSelected ? 'Remove' : 'Add'}
                </button>
                <Link to={`/ingredients/${dish.id}`} className="text-orange-600">Ingredient</Link>
            </div>
        </div>
    </div>
);

export default DishCard;
