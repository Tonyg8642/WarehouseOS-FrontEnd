import { useState } from "react";

const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];
const PRESET_SHIFTS = [
  { label: "2:15 AM - 10:45 AM", start: "02:15", end: "10:45" },
  { label: "4:00 AM - 12:30 PM", start: "04:00", end: "12:30" },
  { label: "4:00 AM - 9:00 AM", start: "04:00", end: "09:00" },
  { label: "5:00 AM - 1:30 PM", start: "05:00", end: "13:30" },
];

export default function Shifts() {
  const [position, setPosition] = useState("");
  const [selectedDay, setSelectedDay] = useState(null);
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [entries, setEntries] = useState([]);

  function toggleDay(dayName) {
    setSelectedDay(selectedDay === dayName ? null : dayName);
  }

  function addEntry(e) {
    e.preventDefault();
    if (!position || !selectedDay || !start || !end) return;

    setEntries((prev) => [
      ...prev,
      {
        id: Date.now(),
        position,
        day: selectedDay,
        start,
        end,
        status: "pending",
      },
    ]);

    setPosition("");
    setSelectedDay(null);
    setStart("");
    setEnd("");
  }

  function selectPresetShift(shift) {
    setStart(shift.start);
    setEnd(shift.end);
  }

  function removeEntry(id) {
    setEntries((prev) => prev.filter((p) => p.id !== id));
  }

  function updateStatus(id, newStatus) {
    setEntries((prev) =>
      prev.map((en) => (en.id === id ? { ...en, status: newStatus } : en)),
    );
  }

  const pending = entries.filter((e) => e.status === "pending");
  const approved = entries.filter((e) => e.status === "approved");
  const denied = entries.filter((e) => e.status === "denied");

  function renderEntry(entry, showActions = false) {
    const statusColor = {
      pending: "#fff3cd",
      approved: "#d4edda",
      denied: "#f8d7da",
    };
    const statusLabel = {
      pending: "Pending",
      approved: "Approved ✓",
      denied: "Denied ✗",
    };

    return (
      <div
        key={entry.id}
        style={{
          background: statusColor[entry.status],
          padding: 12,
          borderRadius: 6,
          border: `1px solid ${Object.entries(statusColor)[Object.keys(statusColor).indexOf(entry.status)]}`,
          marginBottom: 8,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "start",
          }}
        >
          <div>
            <div style={{ fontWeight: 600 }}>{entry.position}</div>
            <div style={{ fontSize: 13, color: "#555" }}>
              {entry.day}, {entry.start} — {entry.end}
            </div>
            <div
              style={{
                fontSize: 12,
                marginTop: 4,
                fontWeight: 500,
                color: "#666",
              }}
            >
              {statusLabel[entry.status]}
            </div>
          </div>

          {showActions && entry.status === "pending" && (
            <div style={{ display: "flex", gap: 6 }}>
              <button
                onClick={() => updateStatus(entry.id, "approved")}
                style={{
                  background: "#28a745",
                  color: "#fff",
                  border: "none",
                  padding: "6px 10px",
                  borderRadius: 4,
                  cursor: "pointer",
                  fontSize: 12,
                }}
              >
                Approve
              </button>
              <button
                onClick={() => updateStatus(entry.id, "denied")}
                style={{
                  background: "#dc3545",
                  color: "#fff",
                  border: "none",
                  padding: "6px 10px",
                  borderRadius: 4,
                  cursor: "pointer",
                  fontSize: 12,
                }}
              >
                Deny
              </button>
            </div>
          )}

          <button
            onClick={() => removeEntry(entry.id)}
            style={{
              marginLeft: 8,
              background: "#e9ecef",
              border: "none",
              padding: "6px 10px",
              borderRadius: 4,
              cursor: "pointer",
              fontSize: 12,
            }}
          >
            Remove
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h1 style={{ marginBottom: "20px", fontSize: "28px" }}>Shift Swap</h1>

      {/* Calendar */}
      <div style={{ marginBottom: 24 }}>
        <h2 style={{ marginTop: 0, marginBottom: 12 }}>Select a Day</h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
            gap: 12,
          }}
        >
          {DAYS.map((dayName) => (
            <div
              key={dayName}
              style={{
                background: "#fff",
                border: "1px solid #ddd",
                borderRadius: 8,
                padding: 12,
                position: "relative",
                minHeight: 100,
                boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
              }}
            >
              <button
                type="button"
                onClick={() => toggleDay(dayName)}
                style={{
                  position: "absolute",
                  top: 8,
                  right: 8,
                  width: 24,
                  height: 24,
                  border: "2px solid #ddd",
                  borderRadius: 4,
                  background: selectedDay === dayName ? "#000" : "#fff",
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
                title={selectedDay === dayName ? "Deselect" : "Select"}
              />
              <div style={{ fontWeight: 600, fontSize: 16 }}>{dayName}</div>
              {selectedDay === dayName && (
                <div
                  style={{
                    marginTop: 8,
                    padding: 6,
                    background: "#e8f4f8",
                    borderRadius: 4,
                    fontSize: 12,
                    color: "#005DAA",
                    fontWeight: 500,
                  }}
                >
                  ✓ Selected
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Form */}
      <div
        style={{
          display: "flex",
          gap: "24px",
          alignItems: "flex-start",
          flexWrap: "wrap",
        }}
      >
        <form
          onSubmit={addEntry}
          style={{
            width: "320px",
            background: "#fff",
            padding: "16px",
            borderRadius: 8,
            boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
          }}
        >
          <h2 style={{ marginTop: 0 }}>Request a Swap</h2>

          <label style={{ display: "block", marginBottom: 8 }}>
            Position
            <input
              value={position}
              onChange={(e) => setPosition(e.target.value)}
              placeholder="e.g. Picker, Packer"
              style={{ display: "block", width: "100%", marginTop: 6 }}
            />
          </label>

          <label style={{ display: "block", marginBottom: 12 }}>
            <div style={{ fontWeight: 600, marginBottom: 6 }}>
              Selected Day:{" "}
              {selectedDay ? (
                <span style={{ color: "#005DAA" }}>{selectedDay}</span>
              ) : (
                <span style={{ color: "#999" }}>None</span>
              )}
            </div>
            {!selectedDay && (
              <div style={{ fontSize: 12, color: "#d9534f" }}>
                Please select a day from the calendar above
              </div>
            )}
          </label>

          <div style={{ marginBottom: 12 }}>
            <div
              style={{
                fontSize: 12,
                fontWeight: 600,
                marginBottom: 8,
                color: "#333",
              }}
            >
              Quick Select Shifts
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {PRESET_SHIFTS.map((shift, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => selectPresetShift(shift)}
                  style={{
                    background:
                      start === shift.start && end === shift.end
                        ? "#005DAA"
                        : "#f0f0f0",
                    color:
                      start === shift.start && end === shift.end
                        ? "#fff"
                        : "#333",
                    border: "1px solid #ddd",
                    padding: "8px 10px",
                    borderRadius: 4,
                    cursor: "pointer",
                    fontSize: 13,
                    textAlign: "left",
                  }}
                >
                  {shift.label}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", gap: 8 }}>
            <button type="submit" disabled={!selectedDay}>
              Add request
            </button>
            <button
              type="button"
              onClick={() => {
                setPosition("");
                setSelectedDay(null);
                setStart("");
                setEnd("");
              }}
            >
              Clear
            </button>
          </div>
        </form>

        <div style={{ flex: 1 }}>
          {/* Pending Requests */}
          <div
            style={{
              background: "#fff",
              padding: 16,
              borderRadius: 8,
              marginBottom: 16,
              boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
            }}
          >
            <h2 style={{ marginTop: 0, color: "#f39c12" }}>
              ⏳ Pending for Approval ({pending.length})
            </h2>
            {pending.length === 0 ? (
              <p style={{ color: "#999" }}>No pending requests.</p>
            ) : (
              pending.map((entry) => renderEntry(entry, true))
            )}
          </div>

          {/* Approved Requests */}
          <div
            style={{
              background: "#fff",
              padding: 16,
              borderRadius: 8,
              marginBottom: 16,
              boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
            }}
          >
            <h2 style={{ marginTop: 0, color: "#28a745" }}>
              ✓ Approved ({approved.length})
            </h2>
            {approved.length === 0 ? (
              <p style={{ color: "#999" }}>No approved requests.</p>
            ) : (
              approved.map((entry) => renderEntry(entry, false))
            )}
          </div>

          {/* Denied Requests */}
          <div
            style={{
              background: "#fff",
              padding: 16,
              borderRadius: 8,
              boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
            }}
          >
            <h2 style={{ marginTop: 0, color: "#dc3545" }}>
              ✗ Denied ({denied.length})
            </h2>
            {denied.length === 0 ? (
              <p style={{ color: "#999" }}>No denied requests.</p>
            ) : (
              denied.map((entry) => renderEntry(entry, false))
            )}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          form {
            width: 100% !important;
            min-width: auto !important;
          }
        }
        @media (max-width: 768px) {
          form {
            width: 100% !important;
            margin-bottom: 20px;
          }
          h1 {
            font-size: 24px !important;
          }
        }
        @media (max-width: 480px) {
          h1 {
            font-size: 20px !important;
            margin-bottom: 16px !important;
          }
          form, form > div {
            width: 100% !important;
            padding: 12px !important;
          }
          h2 {
            font-size: 16px !important;
          }
        }
        button:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
      `}</style>
    </div>
  );
}
