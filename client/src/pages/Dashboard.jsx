
import { useEffect, useState } from "react";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import StatsCards from "../components/StatsCards";
import MonitorTable from "../components/MonitorTable";
import AddMonitorModal from "../components/AddMonitorModal";
import EditMonitorModal from "../components/EditMonitorModal";
import MonitorHistoryModal from "../components/MonitorHistoryModal";

import api from "../services/api";

function Dashboard() {
  const [monitors, setMonitors] = useState([]);

  const [stats, setStats] = useState({
    totalMonitors: 0,
    upMonitors: 0,
    downMonitors: 0,
    uptimePercentage: 0
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedMonitor, setSelectedMonitor] = useState(null);
  const [historyMonitor, setHistoryMonitor] = useState(null);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError("");

      const [monitorResponse, statsResponse] =
        await Promise.all([
          api.get("/monitors"),
          api.get("/monitors/stats")
        ]);

      setMonitors(monitorResponse.data.monitors || []);
      setStats(statsResponse.data.data || {});
    } catch (err) {
      console.error("Dashboard error:", err);

      setError(
        err.response?.data?.message ||
        "Unable to load dashboard data."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  // Pause or resume monitor
  const handleToggle = async (monitor) => {
    try {
      await api.patch(`/monitors/${monitor._id}/toggle`);
      await fetchDashboardData();
    } catch (err) {
      console.error("Toggle error:", err);
      alert(
        err.response?.data?.message ||
        "Unable to update monitor status."
      );
    }
  };

  // Delete monitor
  const handleDelete = async (monitor) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${monitor.name}"? Its monitoring history will also be deleted.`
    );

    if (!confirmed) return;

    try {
      await api.delete(`/monitors/${monitor._id}`);
      await fetchDashboardData();
    } catch (err) {
      console.error("Delete error:", err);
      alert(
        err.response?.data?.message ||
        "Unable to delete monitor."
      );
    }
  };

  return (
    <div className="dashboard-layout">

      <Sidebar />

      <main className="dashboard-main">

        <Navbar />

        <div className="dashboard-content">

          <div className="dashboard-heading">
            <h1>Dashboard Overview</h1>
            <p>
              Welcome to your website monitoring dashboard.
            </p>
          </div>

          {loading ? (
            <p className="dashboard-message">
              Loading dashboard data...
            </p>
          ) : error ? (
            <div className="dashboard-error">
              <p>{error}</p>
              <button onClick={fetchDashboardData}>
                Try Again
              </button>
            </div>
          ) : (
            <>
              <StatsCards stats={stats} />

              <MonitorTable
                monitors={monitors}
                onAddMonitor={() => setShowAddModal(true)}
                onToggle={handleToggle}
                onDelete={handleDelete}
                onEdit={setSelectedMonitor}
                onHistory={setHistoryMonitor}
              />
            </>
          )}

        </div>

      </main>

      {showAddModal && (
        <AddMonitorModal
          onClose={() => setShowAddModal(false)}
          onSuccess={fetchDashboardData}
        />
      )}

      {selectedMonitor && (
        <EditMonitorModal
          monitor={selectedMonitor}
          onClose={() => setSelectedMonitor(null)}
          onSuccess={fetchDashboardData}
        />
      )}

      {historyMonitor && (
        <MonitorHistoryModal
          monitor={historyMonitor}
          onClose={() => setHistoryMonitor(null)}
        />
      )}

    </div>
  );
}

export default Dashboard;
