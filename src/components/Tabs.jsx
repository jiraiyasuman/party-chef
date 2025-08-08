const Tabs = ({ selected, onChange }) => {
    const tabs = ['STARTER', 'MAIN COURSE', 'DESSERT', 'SIDES'];
    return (
        <div className="flex gap-2 mt-4">
            {tabs.map(tab => (
                <button
                    key={tab}
                    className={`px-4 py-1 rounded-full border ${selected === tab ? 'bg-orange-500 text-white' : 'bg-white text-black'}`}
                    onClick={() => onChange(tab)}
                >
                    {tab}
                </button>
            ))}
        </div>
    );
};

export default Tabs;
