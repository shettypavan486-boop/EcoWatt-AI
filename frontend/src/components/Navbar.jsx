import BoltIcon from "@mui/icons-material/Bolt";

export default function Navbar() {
  return (
    <nav
      style={{
        background: "#111827",
        color: "white",
        padding: "18px",
        textAlign: "center",
        fontSize: "30px",
        fontWeight: "bold",
        boxShadow: "0 4px 10px rgba(0,0,0,.3)"
      }}
    >
      <BoltIcon
        sx={{
          color: "#facc15",
          fontSize: 35,
          verticalAlign: "middle",
          marginRight: 1,
        }}
      />

      EcoWatt AI
    </nav>
  );
}