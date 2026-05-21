function App() {
  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #050816, #0f172a, #1e1b4b)",
      color: "white",
      fontFamily: "Arial",
      padding: "40px"
    }}>
      <header style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}>
        <h2>UNIT Protocol</h2>
        <button style={{
          padding: "12px 22px",
          borderRadius: "12px",
          border: "1px solid #6366f1",
          background: "#111827",
          color: "white"
        }}>
          Connect Wallet
        </button>
      </header>

      <main style={{
        marginTop: "120px",
        maxWidth: "900px"
      }}>
        <h1 style={{
          fontSize: "58px",
          lineHeight: "1.1",
          marginBottom: "20px"
        }}>
          Crypto Decision Intelligence Platform
        </h1>

        <p style={{
          fontSize: "21px",
          color: "#c7d2fe",
          maxWidth: "700px"
        }}>
          Scan tokens, analyze risk, verify staking access and unlock premium UNIT tools through wallet-based access.
        </p>

        <div style={{ marginTop: "35px", display: "flex", gap: "15px" }}>
          <button style={buttonPrimary}>Launch App</button>
          <button style={buttonSecondary}>Staking Dashboard</button>
        </div>

        <section style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "20px",
          marginTop: "80px"
        }}>
          <Card title="AI Risk Scanner" text="Check liquidity, holders, taxes, LP lock and scam signals." />
          <Card title="Premium Access" text="Access controlled by UNIT staking, admin codes and user ID." />
          <Card title="Admin Panel" text="Manage users, access periods, codes, alerts and revocations." />
        </section>
      </main>
    </div>
  );
}

const buttonPrimary = {
  padding: "16px 30px",
  borderRadius: "14px",
  border: "none",
  background: "#4f46e5",
  color: "white",
  fontSize: "17px",
  cursor: "pointer"
};

const buttonSecondary = {
  ...buttonPrimary,
  background: "transparent",
  border: "1px solid #818cf8"
};

function Card({ title, text }) {
  return (
    <div style={{
      background: "rgba(255,255,255,0.08)",
      border: "1px solid rgba(255,255,255,0.15)",
      borderRadius: "20px",
      padding: "25px"
    }}>
      <h3>{title}</h3>
      <p style={{ color: "#cbd5e1" }}>{text}</p>
    </div>
  );
}

export default App;