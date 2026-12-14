
import { useEffect, useState } from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from "recharts";

import { X } from "lucide-react";
import api from "../services/api";

function MonitorHistoryModal({ monitor, onClose }) {
  const [checks, setChecks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const response = await api.get(
          `/monitors/${monitor._id}/history`
        );

        const history =
          response.data.checks ||
          response.data.data ||
          response.data.history ||
          [];

        setChecks(history);
      } catch (err) {
        console.error("History error:", err);
        setError(
          err.response?.data?.message ||
          "Unable to load monitoring history."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, [monitor._id]);

  const chartData = [...checks]
    .reverse()
    .filter((check) => Number.isFinite(Number(check.responseTime)))
    .map((check) => ({
      time: new Date(check.checkedAt).toLocaleTimeString(),
      responseTime: Number(check.responseTime)
    }));

  return (
    <div className="modal-overlay">
      <div className="history-modal">

        <div className="modal-header">
          <div>
            <h2>Monitoring History</h2>
            <p>{monitor.name}</p>
          </div>

          <button
            className="close-modal"
            onClick={onClose}
          >
            <X size={20} />
          </button>
        </div>

        {loading ? (
          <p>Loading history...</p>
        ) : error ? (
          <p className="modal-error">{error}</p>
        ) : (
          <>
            <h3 className="history-chart-title">
              Response Time (ms)
            </h3>

            {chartData.length > 0 ? (
              <div className="history-chart">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" />
                    <YAxis />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="responseTime"
                      stroke="#2563eb"
                      strokeWidth={2}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <p>No response-time data available yet.</p>
            )}

            <h3 className="history-chart-title">
              Recent Checks
            </h3>

            <div className="history-list">
              {checks.length === 0 ? (
                <p>No monitoring checks recorded yet.</p>
              ) : (
                checks.map((check) => (
                  <div
                    className="history-row"
                    key={check._id}
                  >
                    <span>
                      {new Date(check.checkedAt).toLocaleString()}
                    </span>

                    <span className={`status-badge ${
                      check.status?.toLowerCase()
                    }`}>
                      {check.status}
                    </span>

                    <span>
                      {check.responseTime ?? "—"} ms
                    </span>

                    <span>
                      {check.httpStatusCode ?? "—"}
                    </span>
                  </div>
                ))
              )}
            </div>
          </>
        )}

      </div>
    </div>
  );
}

export default MonitorHistoryModal;
