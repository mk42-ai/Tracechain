import { GetEventsListParams } from "../../../api/services/events/types";
import AccessLogBody from "./components/Body";
import AccessLogHeader from "./components/Header";
import { useAccessLog } from "./hooks/useAccessLog";
import { mapEventsToAccessLogRows } from "./utils/mapEventsToAccessLogRows";
import { useMemo } from "react";

const AccessLogPage = () => {
  const params = useMemo<GetEventsListParams>(
    () => ({ sortBy: "createdAt", sortOrder: "desc" }),
    []
  );

  const { data, loading, loadingMore, error, containerRef, handleLoadMore } = useAccessLog(params);
  const tableData = mapEventsToAccessLogRows(data);

  return (
    <div className="mt-5 mr-5">
      <AccessLogHeader />
      <AccessLogBody
        loading={loading}
        loadingMore={loadingMore}
        error={error}
        tableData={tableData}
        containerRef={containerRef}
        handleLoadMore={handleLoadMore}
      />
    </div>
  );
};

export default AccessLogPage;