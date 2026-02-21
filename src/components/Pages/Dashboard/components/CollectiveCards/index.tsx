import { FC, useEffect, useState } from "react";
import {
    ChartAutomationIcon,
    ChartGuardIcon,
    ChartThunderIcon,
    ChartUpArrowIcon
} from "../../../../Icons";
import { DashboardCollectiveCardsProps } from "../../types";
import Loader from "../../../../Loader";
import DashboardCard from "./DashboardCard";

const INTERVAL_SECONDS = 300; // 5 minutes

const CollectiveCards: FC<DashboardCollectiveCardsProps> = ({
    totalBatches,
    todayBatches,
    complianceScore,
    loading = false,
    // events,
    // loadingEvent = false,
    eventInspector
}) => {
    const { totalEvents, totalEventsLoading } = eventInspector;
    const [anchorStart] = useState(() => Date.now());
    const [timer, setTimer] = useState<number>(INTERVAL_SECONDS);
    const [loadingTimer, setLoadingTimer] = useState<boolean>(true);

    useEffect(() => {
        const interval = setInterval(() => {
            const elapsedSeconds = Math.floor((Date.now() - anchorStart) / 1000);
            const remaining = INTERVAL_SECONDS - (elapsedSeconds % INTERVAL_SECONDS);
            setTimer(remaining);
            if (loadingTimer) setLoadingTimer(false);
        }, 1000);

        return () => clearInterval(interval);
    }, [anchorStart, loadingTimer]);

    const formatTimer = (): string => {
        const minutes = Math.floor(timer / 60).toString().padStart(2, "0");
        const seconds = (timer % 60).toString().padStart(2, "0");
        return `${minutes}:${seconds}`;
    };


    const renderCardValue = (value?: number | string, isLoading?: boolean) =>
        isLoading || value === undefined
            ? <Loader className="items-center justify-center" />
            : value;

    return (
        <div className="flex items-center justify-between w-full">
            <div className="grid grid-cols-4 gap-3 w-full text-center">

                {/* Total Batches */}
                <DashboardCard
                    title="Total Batches Anchored"
                    value={renderCardValue(totalBatches, loading)}
                    extraText={totalBatches === undefined ? "Loading..." : `+${todayBatches ?? 0} today`}
                    icon={<ChartUpArrowIcon />}
                    iconColor="#66B4CC"
                />

                {/* Events Secured */}
                <DashboardCard
                    title="Events Secured"
                    value={renderCardValue(totalEvents, totalEventsLoading)}
                    extraText="Real-time"
                    icon={<ChartThunderIcon />}
                    iconColor="#66B4CC"
                />

                {/* Compliance Score */}
                <DashboardCard
                    title="Compliance Score"
                    value={renderCardValue(complianceScore, loading)}
                    extraText="No violations"
                    icon={<ChartGuardIcon />}
                    iconColor="#66B4CC"
                    suffix="%"
                />

                {/* Next Anchor */}
                <DashboardCard
                    title="Next Anchor In"
                    value={loadingTimer ? <Loader className="items-center justify-center" /> : formatTimer()}
                    extraText="Automated"
                    icon={<ChartAutomationIcon />}
                    iconColor="#66B4CC"
                />

            </div>
        </div>
    );
};

export default CollectiveCards;
