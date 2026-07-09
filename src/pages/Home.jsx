import { useSearchHistory } from "../context/SearchHistoryContext";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const { history, clearHistory } = useSearchHistory();
  const navigate = useNavigate();

  function goToSearch(entry) {
    // entry.term format: "name | number" when both provided
    const parts = entry.term.split(" | ");
    const name = parts[0] || "";
    const number = parts[1] || "";
    const params = new URLSearchParams();
    if (name) params.set("name", name);
    if (number) params.set("number", number);
    navigate(`/search?${params.toString()}`);
  }

  return (
    <>
      <h1 style={{ fontSize: "28px", marginBottom: "16px" }}>
        Welcome to WarehouseOS
      </h1>

      <p style={{ fontSize: "16px", lineHeight: "1.6" }}>
        Search Costco items, swap shifts, and manage your warehouse tools all in
        one place.
      </p>

      {history.length > 0 && (
        <section style={{ marginTop: 30 }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 12,
            }}
          >
            <h2 style={{ fontSize: "20px", margin: 0 }}>
              Recent Search History
            </h2>
            <button
              type="button"
              onClick={() => clearHistory()}
              style={{
                background: "transparent",
                border: "1px solid #ddd",
                padding: "6px 10px",
                borderRadius: 6,
                cursor: "pointer",
              }}
            >
              Clear History
            </button>
          </div>
          <div style={{ display: "grid", gap: 10 }}>
            {history.slice(0, 5).map((entry) => (
              <button
                key={entry.id}
                type="button"
                onClick={() => goToSearch(entry)}
                style={{
                  textAlign: "left",
                  padding: 14,
                  borderRadius: 10,
                  background: "#fff",
                  border: "1px solid #ddd",
                  cursor: "pointer",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                  }}
                >
                  <div style={{ fontWeight: 700 }}>{entry.term}</div>
                  <div style={{ color: "#888", fontSize: 12 }}>
                    {new Date(entry.timestamp).toLocaleString()}
                  </div>
                </div>

                {entry.matchedDetails && entry.matchedDetails.length > 0 ? (
                  <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
                    {entry.matchedDetails.map((m) => (
                      <div
                        key={m.id}
                        style={{
                          display: "flex",
                          gap: 8,
                          alignItems: "center",
                          background: "#fafafa",
                          padding: 6,
                          borderRadius: 8,
                        }}
                      >
                        <img
                          src={m.image}
                          alt={m.name}
                          style={{
                            width: 48,
                            height: 48,
                            objectFit: "cover",
                            borderRadius: 6,
                          }}
                        />
                        <div style={{ fontSize: 13 }}>
                          <div style={{ fontWeight: 600 }}>{m.name}</div>
                          <div style={{ color: "#555", fontSize: 12 }}>
                            ${m.price?.toFixed(2)} • {m.itemNumber}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div style={{ color: "#555", marginTop: 6, fontSize: 14 }}>
                    {entry.matched.length > 0
                      ? `Found: ${entry.matched.join(", ")}`
                      : "No matching items"}
                  </div>
                )}
              </button>
            ))}
          </div>
        </section>
      )}

      <style>{`
        @media (max-width: 768px) {
          h1 {
            font-size: 24px !important;
          }
          p {
            font-size: 14px !important;
          }
        }
        @media (max-width: 480px) {
          h1 {
            font-size: 20px !important;
          }
          p {
            font-size: 13px !important;
          }
        }
      `}</style>
    </>
  );
}
