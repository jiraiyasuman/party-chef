const SearchBar = ({ value, onChange }) => (
    <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search dish for your party..."
        className="w-full p-2 border rounded"
    />
);
export default SearchBar;