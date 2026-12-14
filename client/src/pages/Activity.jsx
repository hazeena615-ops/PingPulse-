
import { useEffect, useState } from "react";
import {
  Activity as ActivityIcon,
  CheckCircle,
  XCircle,
  Clock,
  Zap,
  Globe
} from "lucide-react";

import PageLayout from "../components/PageLayout";
import api from "../services/api";

function ActivityPage() {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchActivities = async () => {
      try {
        const monitorResponse = await api.get("/monitors");
        const monitors = monitorResponse.data.monitors || [];

        const historyResponses = await Promise.all(
          monitors.map(async (monitor) => {
            try {
              const response = await api.get(
                `/monitors/${monitor._id}/history`
              );

              const data = response.data;
              const checks =
                data.checks ||
                data.data?.checks ||
                data.history ||
                data.data ||
                [];

              return Array.isArray(checks)
                ? checks.map((check) => ({
                    ...check,
                    monitorName: monitor.name,
                  }))
                : [];
            } catch (err) {
              console.error(`History error for ${monitor.name}:`, err);
              return [];
            }
          })
        );

        const allActivities = historyResponses
          .flat()
          .sort(
            (a, b) =>
              new Date(b.checkedAt || b.createdAt) -
              new Date(a.checkedAt || a.createdAt)
          );

        setActivities(allActivities);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Unable to load activity."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchActivities();
  }, []);

  const formatDate = (date) => {
    if (!date) return "Time unavailable";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Time unavailable";
    }

    return parsedDate.toLocaleString();
  };

  return (
    <PageLayout
      title="Activity History"
      description="Track the health and performance of your websites."
    >
      <div className="activity-page">

        <div className="activity-summary-card">
          <div className="activity-summary-icon">
            <ActivityIcon size={25} />
          </div>

          <div>
            <span>Total recorded checks</span>
            <h2>{activities.length}</h2>
            <p>Your website monitoring history</p>
          </div>
        </div>

        <section className="activity-panel">
          <div className="activity-panel-heading">
            <div>
              <h2>Recent Monitoring Activity</h2>
              <p>Latest website health checks</p>
            </div>

            <span className="activity-live-label">
              <span className="activity-live-dot"></span>
              Monitoring history
            </span>
          </div>

          {loading ? (
            <div className="activity-loading">
              <div className="activity-spinner"></div>
              <p>Loading monitoring activity...</p>
            </div>
          ) : error ? (
            <div className="activity-error">{error}</div>
          ) : activities.length === 0 ? (
            <div className="activity-empty">
              <div className="activity-empty-icon">
                <Globe size={32} />
              </div>
              <h3>No activity yet</h3>
              <p>
                Your monitoring checks will appear here once your
                websites are checked.
              </p>
            </div>
          ) : (
            <div className="activity-timeline">
              {activities.map((item, index) => {
                const isUp = item.status === "UP";

                return (
                  <div
                    className="activity-timeline-item"
                    key={item._id || `${item.monitorId}-${index}`}
                    style={{ animationDelay: `${index * 70}ms` }}
                  >
                    <div className={`activity-timeline-marker ${isUp ? "success" : "failure"}`}>
                      {isUp ? (
                        <CheckCircle size={17} />
                      ) : (
                        <XCircle size={17} />
                      )}
                    </div>

                    <div className="activity-event-card">
                      <div className="activity-event-main">
                        <div className="activity-event-title">
                          <h3>{item.monitorName || "Website"}</h3>

                          <span className={`activity-status ${isUp ? "up" : "down"}`}>
                            {item.status || "UNKNOWN"}
                          </span>
                        </div>

                        <p className="activity-event-message">
                          {item.httpStatusCode
                            ? `HTTP response: ${item.httpStatusCode}`
                            : item.errorMessage || "No HTTP response"}
                        </p>

                        <div className="activity-event-meta">
                          <span>
                            <Clock size={13} />
                            {formatDate(item.checkedAt || item.createdAt)}
                          </span>

                          <span>
                            <Zap size={13} />
                            {typeof item.responseTime === "number"
                              ? `${item.responseTime} ms`
                              : "N/A"}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </PageLayout>
  );
}

export default ActivityPage;
