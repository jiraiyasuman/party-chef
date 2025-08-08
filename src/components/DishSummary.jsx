const DishSummary = ({ counts }) => (
    <div className="fixed bottom-0 left-0 w-full p-4 bg-white border-t shadow-md flex justify-between items-center">
        <span>Total Dishes Selected: {counts.total}</span>
        <button className="bg-green-500 text-white px-4 py-2 rounded">Continue</button>
    </div>
);

export default DishSummary;
