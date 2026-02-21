
import { EventItem } from "../../../../api/services/events/types";
import { AccessLogTableRow } from "../types";

export const mapEventsToAccessLogRows = (
  events: EventItem[]
): AccessLogTableRow[] =>
  events.map((event) => ({
    id: event.id,
    eventId: event.eventId,
    eventType: event.eventType,
    logUri: event.logUri,
  }));
