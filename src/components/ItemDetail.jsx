export default function ItemDetail({ item, onClose }) {
  if (!item) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0, 0, 0, 0.5)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
        padding: 20,
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: "#fff",
          borderRadius: 12,
          maxWidth: 800,
          width: "100%",
          maxHeight: "90vh",
          overflow: "auto",
          boxShadow: "0 10px 40px rgba(0,0,0,0.2)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 0 }}>
          {/* Image Section */}
          <div
            style={{
              background: "#f9f9f9",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              minHeight: 300,
              borderRight: "1px solid #ddd",
            }}
          >
            <img
              src={item.image}
              alt={item.name}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
          </div>

          {/* Details Section */}
          <div style={{ padding: 28 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: 20 }}>
              <div>
                <div style={{ fontSize: 14, color: "#666", marginBottom: 4 }}>Item #{item.itemNumber}</div>
                <h1 style={{ fontSize: 28, margin: 0, marginBottom: 4 }}>{item.name}</h1>
                <div style={{ fontSize: 18, color: "#005DAA", fontWeight: 600 }}>${item.price?.toFixed(2)}</div>
              </div>
              <button
                onClick={onClose}
                style={{
                  background: "none",
                  border: "none",
                  fontSize: 24,
                  cursor: "pointer",
                  color: "#999",
                }}
              >
                ✕
              </button>
            </div>

            <div style={{ borderTop: "1px solid #eee", paddingTop: 20, marginBottom: 20 }}>
              <div style={{ marginBottom: 16 }}>
                <div style={{ fontSize: 12, color: "#999", fontWeight: 600, marginBottom: 4 }}>WAREHOUSE LOCATION</div>
                <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 2 }}>📍 {item.warehouse}</div>
                <div style={{ fontSize: 14, color: "#555", marginBottom: 1 }}>
                  🏷️ Aisle: <strong>{item.aisle}</strong>
                </div>
                <div style={{ fontSize: 14, color: "#555", marginBottom: 1 }}>
                  ⬆️ Bay: <strong>{item.bay}</strong>
                </div>
              </div>

              <div style={{ marginBottom: 16 }}>
                <div style={{ fontSize: 12, color: "#999", fontWeight: 600, marginBottom: 4 }}>INVENTORY</div>
                <div style={{ fontSize: 14 }}>
                  📊 Quantity: <strong>{item.quantity} units</strong>
                </div>
              </div>

              <div style={{ marginBottom: 16 }}>
                <div style={{ fontSize: 12, color: "#999", fontWeight: 600, marginBottom: 4 }}>DELIVERY SCHEDULE</div>
                <div style={{ fontSize: 14, marginBottom: 2 }}>
                  🚚 Last Delivery: <strong>{item.lastDelivery}</strong>
                </div>
                <div style={{ fontSize: 14 }}>
                  ⏰ Next Restock: <strong>{item.nextRestock}</strong>
                </div>
              </div>

              <div>
                <div style={{ fontSize: 12, color: "#999", fontWeight: 600, marginBottom: 4 }}>AVAILABLE STORES</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {item.stores.map((store) => (
                    <div
                      key={store}
                      style={{
                        background: "#e9ecef",
                        padding: "6px 12px",
                        borderRadius: 6,
                        fontSize: 13,
                      }}
                    >
                      {store}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Warehouse Map */}
        <div style={{ borderTop: "1px solid #eee", padding: 28 }}>
          <h2 style={{ marginTop: 0, marginBottom: 16 }}>Warehouse Map</h2>
          <WarehouseMap item={item} />
        </div>
      </div>
    </div>
  );
}

function WarehouseMap({ item }) {
  const aisles = [
    { id: "A1", name: "Aisle 1", items: [] },
    { id: "A2", name: "Aisle 2", items: [] },
    { id: "A3", name: "Aisle 3", items: [] },
    { id: "A4", name: "Aisle 4", items: [] },
  ];

  const freeAisles = [
    { id: "F1", name: "Freezer A", items: [] },
    { id: "F2", name: "Freezer B", items: [] },
  ];

  const delisections = [
    { id: "D1", name: "Deli/Meat", items: [] },
    { id: "D2", name: "Produce", items: [] },
  ];

  const isInFreezer = item.aisle?.toLowerCase().includes("freezer");

  return (
    <div style={{ background: "#f9f9f9", padding: 20, borderRadius: 8 }}>
      <div style={{ marginBottom: 20 }}>
        <div style={{ fontSize: 12, color: "#666", marginBottom: 12 }}>Your item is located at:</div>
        <div style={{ background: "#fff3cd", padding: 12, borderRadius: 6, marginBottom: 16 }}>
          <strong>{item.aisle}</strong> • <strong>{item.bay}</strong>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {/* Left side */}
        <div>
          <div style={{ fontSize: 12, color: "#666", fontWeight: 600, marginBottom: 8 }}>MAIN AISLES</div>
          {aisles.map((aisle) => (
            <div
              key={aisle.id}
              style={{
                padding: 12,
                marginBottom: 8,
                borderRadius: 6,
                background: "#fff",
                border: "1px solid #ddd",
                cursor: "pointer",
              }}
            >
              <div style={{ fontSize: 14 }}>{aisle.name}</div>
            </div>
          ))}
        </div>

        {/* Right side */}
        <div>
          <div style={{ fontSize: 12, color: "#666", fontWeight: 600, marginBottom: 8 }}>SPECIALTY SECTIONS</div>
          {freeAisles.map((aisle) => (
            <div
              key={aisle.id}
              style={{
                padding: 12,
                marginBottom: 8,
                borderRadius: 6,
                background: isInFreezer && item.aisle?.includes(aisle.name) ? "#cfe2ff" : "#fff",
                border: isInFreezer && item.aisle?.includes(aisle.name) ? "2px solid #0d6efd" : "1px solid #ddd",
                fontWeight: isInFreezer && item.aisle?.includes(aisle.name) ? 600 : 400,
              }}
            >
              <div style={{ fontSize: 14 }}>❄️ {aisle.name}</div>
            </div>
          ))}
          {delisections.map((section) => (
            <div
              key={section.id}
              style={{
                padding: 12,
                marginBottom: 8,
                borderRadius: 6,
                background: "#fff",
                border: "1px solid #ddd",
              }}
            >
              <div style={{ fontSize: 14 }}>{section.name}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ marginTop: 16, padding: 12, background: "#e7f3ff", borderRadius: 6, fontSize: 13 }}>
        <strong>📌 Location:</strong> {item.warehouse} • {item.aisle} • {item.bay}
      </div>
    </div>
  );
}
