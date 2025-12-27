function StudentControls({ filter, setFilter, sortOrder, setSortOrder, searchTerm, setSearchTerm }) {

    const toggleSort = () => {
        setSortOrder(sortOrder === 'desc' ? 'asc' : 'desc');
    };

    return (
        <div className="controls">
            { }
            <div className="filters">
                <button
                    className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
                    onClick={() => setFilter('all')}
                >
                    All
                </button>
                <button
                    className={`filter-btn ${filter === 'pass' ? 'active' : ''}`}
                    onClick={() => setFilter('pass')}
                >
                    Pass
                </button>
                <button
                    className={`filter-btn ${filter === 'fail' ? 'active' : ''}`}
                    onClick={() => setFilter('fail')}
                >
                    Fail
                </button>
            </div>

            { }
            <input
                className="input search"
                placeholder="Search by name"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />

            { }
            <button className="btn sort-btn" onClick={toggleSort}>
                Sort: {sortOrder === 'desc' ? 'High -> Low' : 'Low -> High'}
            </button>
        </div>
    );
}

export default StudentControls;