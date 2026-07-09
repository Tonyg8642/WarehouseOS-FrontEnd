export default function Header() {
  return (
    <>
      <header
        style={{
          height: "70px",
          background: "#005DAA",
          color: "white",
          display: "flex",
          alignItems: "center",
          padding: "0 30px",
          fontSize: "24px",
          fontWeight: "bold",
        }}
      >
        WarehouseOS
      </header>

      <style>{`
        @media (max-width: 768px) {
          header {
            height: 60px !important;
            padding: 0 20px !important;
            font-size: 20px !important;
          }
        }
        @media (max-width: 480px) {
          header {
            height: 50px !important;
            padding: 0 16px !important;
            font-size: 18px !important;
          }
        }
      `}</style>
    </>
  );
}
