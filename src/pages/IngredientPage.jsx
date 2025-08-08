import { useParams, Link } from 'react-router-dom';
import data from '../data/dishes.json';

const IngredientPage = () => {
    const { dishId } = useParams();
    const dish = data.find(d => d.id === parseInt(dishId));

    return (
        <div className="p-4">
            <Link to="/" className="text-blue-500">← Back</Link>
            <h1 className="text-xl font-bold mt-2">{dish.name}</h1>
            <p className="mb-4">{dish.description}</p>
            <h2 className="text-lg font-semibold">Ingredients:</h2>
            <ul className="list-disc list-inside">
                {dish.ingredients.map((i, idx) => (
                    <li key={idx}>{i.item}: {i.quantity}</li>
                ))}
            </ul>
        </div>
    );
};

export default IngredientPage;
