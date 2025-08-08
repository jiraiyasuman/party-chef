const FilterToggle = ({ vegOnly, setVegOnly, nonVegOnly, setNonVegOnly }) => (
    <div className="flex gap-4 mt-4">
        <label className="flex items-center gap-1">
            <input type="checkbox" checked={vegOnly} onChange={() => setVegOnly(!vegOnly)} /> Veg
        </label>
        <label className="flex items-center gap-1">
            <input type="checkbox" checked={nonVegOnly} onChange={() => setNonVegOnly(!nonVegOnly)} /> Non-Veg
        </label>
    </div>
);
export default FilterToggle;
