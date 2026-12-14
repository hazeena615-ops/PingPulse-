
import { useState } from "react";
import api from "../services/api";
import { X } from "lucide-react";

function AddMonitorModal({ onClose, onSuccess }) {
  const [name, setName] = useState("");
  const [url, setUrl] = useState("");
  const [intervalMinutes, setIntervalMinutes] = useState(5);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);

      await api.post("/monitors", {
        name: name.trim(),
        url: url.trim(),
        intervalMinutes: Number(intervalMinutes)
      });

      await onSuccess();
      onClose();

    } catch (err) {
      console.error("Add monitor error:", err);

      setError(
        err.response?.data?.message ||
        err.response?.data?.error ||
        "Unable to add monitor. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay">

      <div className="monitor-modal">

        <div className="modal-header">
          <h2>Add Website Monitor</h2>

          <button
            type="button"
            className="close-modal"
            onClick={onClose}
          >
            <X size={20} />
          </button>
        </div>

        <p className="modal-description">
          Add a website to start monitoring its availability.
        </p>

        <form onSubmit={handleSubmit}>

          <label>Website Name</label>
          <input
            type="text"
            placeholder="Example: My Portfolio"
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={100}
            required
          />

          <label>Website URL</label>
          <input
            type="url"
            placeholder="https://example.com"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            required
          />

          <label>Monitoring Interval</label>

          <select
            value={intervalMinutes}
            onChange={(e) =>
              setIntervalMinutes(e.target.value)
            }
          >
            <option value={1}>Every 1 minute</option>
            <option value={5}>Every 5 minutes</option>
            <option value={10}>Every 10 minutes</option>
            <option value={15}>Every 15 minutes</option>
            <option value={30}>Every 30 minutes</option>
            <option value={60}>Every 60 minutes</option>
          </select>

          {error && (
            <p className="modal-error">{error}</p>
          )}

          <div className="modal-actions">

            <button
              type="button"
              className="cancel-btn"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="submit-btn"
              disabled={loading}
            >
              {loading ? "Adding..." : "Add Monitor"}
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default AddMonitorModal;
