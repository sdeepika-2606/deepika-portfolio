export default function Footer() {
  return (
    <footer style={{
      background: "#0F3D3A",
      color: "#F5DABF",
      textAlign: "center",
      padding: "24px 16px",
      fontSize: "13px"
    }}>
      © {new Date().getFullYear()} Deepika S. | All Rights Reserved.
    </footer>
  );
}
