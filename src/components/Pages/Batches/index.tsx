import { buttons } from "./constants";
import { useBatch } from "./hook/useBatch";
import BatchesBody from "./components/Body";
import BatchesHeader from "./components/Header";

const BatchesPage = () => {
    const {
        batches,
        loading,
        loadingMore,
        filterStatus,
        handleFilterClick,
        handleLoadMore,
        from,
        to,
        setFrom,
        setTo,
        handleSearch,
        handleTimeRange,
    } = useBatch();

    return (
        <div className="mt-5 mr-5">
            <BatchesHeader onSearch={handleSearch} />
            <BatchesBody
                batches={batches}
                filterStatus={filterStatus}
                onFilterClick={handleFilterClick}
                buttons={buttons}
                loading={loading}
                handleLoadMore={handleLoadMore}
                from={from}
                setFrom={setFrom}
                to={to}
                setTo={setTo}
                handleTimeRange={handleTimeRange}
                loadingMore={loadingMore}
            />
        </div>
    );
};

export default BatchesPage;
