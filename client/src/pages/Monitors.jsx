
import { useEffect, useState } from "react";
import {
  Globe,
  ExternalLink,
  Search,
  Clock,
  CheckCircle,
  XCircle,
  PauseCircle
} from "lucide-react";

import PageLayout from "../components/PageLayout";
import api from "../services/api";

function Monitors() {
  const [monitors, setMonitors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchMonitors = async () => {
      try {
        const response = await api.get("/monitors");
        setMonitors(response.data.monitors || []);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Unable to load monitors."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchMonitors();
  }, []);

  const filteredMonitors = monitors.filter((monitor) =>
    `${monitor.name} ${monitor.url}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const upCount = monitors.filter(
    (monitor) => !monitor.isPaused && monitor.status === "UP"
  ).length;

  const downCount = monitors.filter(
    (monitor) => !monitor.isPaused && monitor.status === "DOWN"
  ).length;

  const pausedCount = monitors.filter(
    (monitor) => monitor.isPaused
  ).length;

  return (
    <PageLayout
      title="All Monitors"
      description="Manage and track the health of your registered websites."
    >
      <div className="monitors-page">

        <div className="monitor-overview-grid">
          <div className="monitor-overview-card">
            <div className="monitor-overview-icon blue">
              <Globe size={22} />
            </div>
            <div>
              <span>Total Monitors</span>
              <h3>{monitors.length}</h3>
            </div>
          </div>

          <div className="monitor-overview-card">
            <div className="monitor-overview-icon green">
              <CheckCircle size={22} />
            </div>
            <div>
              <span>Websites UP</span>
              <h3>{upCount}</h3>
            </div>
          </div>

          <div className="monitor-overview-card">
            <div className="monitor-overview-icon red">
              <XCircle size={22} />
            </div>
            <div>
              <span>Websites DOWN</span>
              <h3>{downCount}</h3>
            </div>
          </div>

          <div className="monitor-overview-card">
            <div className="monitor-overview-icon purple">
              <PauseCircle size={22} />
            </div>
            <div>
              <span>Paused</span>
              <h3>{pausedCount}</h3>
            </div>
          </div>
        </div>

        <section className="monitors-panel">
          <div className="monitors-panel-heading">
            <div>
              <h2>Your Websites</h2>
              <p>{monitors.length} registered website(s)</p>
            </div>

            <div className="monitor-search">
              <Search size={17} />
              <input
                type="text"
                placeholder="Search websites..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          {loading ? (
            <div className="monitors-loading">
              <div className="activity-spinner"></div>
              <p>Loading your websites...</p>
            </div>
          ) : error ? (
            <div className="activity-error">{error}</div>
          ) : filteredMonitors.length === 0 ? (
            <div className="monitors-empty">
              <div className="monitors-empty-icon">
                <Globe size={32} />
              </div>

              <h3>
                {monitors.length === 0
                  ? "No monitors yet"
                  : "No matching websites"}
              </h3>

              <p>
                {monitors.length === 0
                  ? "Add your first website from the Dashboard to start monitoring."
                  : "Try searching with a different website name or URL."}
              </p>
            </div>
          ) : (
            <div className="monitor-cards-grid">
              {filteredMonitors.map((monitor, index) => {
                const status = monitor.isPaused
                  ? "paused"
                  : (monitor.status || "UNKNOWN").toLowerCase();

                return (
                  <article
                    className="monitor-detail-card"
                    key={monitor._id}
                    style={{ animationDelay: `${index * 80}ms` }}
                  >
                    <div className="monitor-detail-top">
                      <div className="monitor-detail-icon">
                        <Globe size={23} />
                      </div>

                      <span className={`monitor-detail-status ${status}`}>
                        <span className="monitor-status-dot"></span>
                        {monitor.isPaused
                          ? "PAUSED"
                          : monitor.status || "UNKNOWN"}
                      </span>
                    </div>

                    <h3>{monitor.name}</h3>

                    <a
                      className="monitor-detail-url"
                      href={monitor.url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <span>{monitor.url}</span>
                      <ExternalLink size={14} />
                    </a>

                    <div className="monitor-detail-footer">
                      <div>
                        <Clock size={15} />
                        <span>
                          Every {monitor.intervalMinutes} min
                        </span>
                      </div>

                      <span>
                        {monitor.lastCheckedAt
                          ? new Date(monitor.lastCheckedAt).toLocaleString()
                          : "Not checked yet"}
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </PageLayout>
  );
}

export default Monitors;
