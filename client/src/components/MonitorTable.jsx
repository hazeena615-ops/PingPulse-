
import {
  ExternalLink,
  Globe,
  Pencil,
  Pause,
  Play,
  Trash2,
  History,
  Clock,
  Activity
} from "lucide-react";

function MonitorTable({
  monitors = [],
  onAddMonitor,
  onToggle,
  onDelete,
  onEdit,
  onHistory
}) {
  const formatDate = (date) => {
    if (!date) return "Not checked yet";

    return new Date(date).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  return (
    <div className="monitor-section">

      <div className="section-header">
        <div>
          <div className="monitor-heading-label">
            <Activity size={15} />
            WEBSITE MANAGEMENT
          </div>

          <h2>Website Monitors</h2>
          <p>Track and manage the health of your websites.</p>
        </div>

        <button
          className="add-monitor-btn"
          onClick={onAddMonitor}
          type="button"
        >
          <span>+</span> Add Monitor
        </button>
      </div>

      <div className="table-wrapper">
        <table className="monitor-table">

          <thead>
            <tr>
              <th>WEBSITE</th>
              <th>STATUS</th>
              <th>CHECK INTERVAL</th>
              <th>LAST CHECKED</th>
              <th>ACTIONS</th>
            </tr>
          </thead>

          <tbody>
            {monitors.length === 0 ? (
              <tr>
                <td colSpan="5">
                  <div className="monitor-empty">
                    <div className="monitor-empty-icon">
                      <Globe size={30} />
                    </div>

                    <h3>No websites monitored yet</h3>

                    <p>
                      Add your first website to start tracking
                      availability and performance.
                    </p>

                    <button
                      className="add-monitor-btn"
                      onClick={onAddMonitor}
                      type="button"
                    >
                      + Add Your First Monitor
                    </button>
                  </div>
                </td>
              </tr>
            ) : (
              monitors.map((monitor) => {
                const status = monitor.isPaused
                  ? "paused"
                  : (monitor.status || "UNKNOWN").toLowerCase();

                return (
                  <tr key={monitor._id}>

                    <td>
                      <div className="website-cell">
                        <div className="website-icon">
                          <Globe size={21} />
                        </div>

                        <div className="website-details">
                          <strong>{monitor.name}</strong>

                          <a
                            href={monitor.url}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <span>{monitor.url}</span>
                            <ExternalLink size={13} />
                          </a>
                        </div>
                      </div>
                    </td>

                    <td>
                      <span className={`monitor-status ${status}`}>
                        <span className="status-indicator"></span>
                        {monitor.isPaused
                          ? "Paused"
                          : monitor.status || "UNKNOWN"}
                      </span>
                    </td>

                    <td>
                      <div className="interval-cell">
                        <Clock size={15} />
                        Every {monitor.intervalMinutes} min
                      </div>
                    </td>

                    <td>
                      <span className="last-checked">
                        {formatDate(monitor.lastCheckedAt)}
                      </span>
                    </td>

                    <td>
                      <div className="monitor-actions">

                        <button
                          type="button"
                          onClick={() => onHistory(monitor)}
                          title="View history"
                          aria-label="View history"
                          className="history-action"
                        >
                          <History size={17} />
                        </button>

                        <button
                          type="button"
                          onClick={() => onEdit(monitor)}
                          title="Edit monitor"
                          aria-label="Edit monitor"
                          className="edit-action"
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          type="button"
                          onClick={() => onToggle(monitor)}
                          title={monitor.isPaused ? "Resume" : "Pause"}
                          aria-label={monitor.isPaused ? "Resume" : "Pause"}
                          className="pause-action"
                        >
                          {monitor.isPaused
                            ? <Play size={17} />
                            : <Pause size={17} />}
                        </button>

                        <button
                          type="button"
                          onClick={() => onDelete(monitor)}
                          title="Delete monitor"
                          aria-label="Delete monitor"
                          className="delete-action"
                        >
                          <Trash2 size={17} />
                        </button>

                      </div>
                    </td>

                  </tr>
                );
              })
            )}
          </tbody>

        </table>
      </div>
    </div>
  );
}

export default MonitorTable;
