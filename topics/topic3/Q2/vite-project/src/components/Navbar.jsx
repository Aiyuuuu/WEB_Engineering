function Navbar() {
  return (
    <nav style={{ padding: "1rem", backgroundColor: "#333", color: "#fff", display: "flex", 
    justifyContent: "space-between", alignItems: "center" }}>
      <h2 style={{ margin: 0 }}>MyApp</h2>
      <ul style={{ display: "flex", gap: "1rem", listStyle: "none", margin: 0, padding: 0 }}>
        <li><a href="#" style={{ color: "#fff", textDecoration: "none" }}>Home</a></li>
        <li><a href="#" style={{ color: "#fff", textDecoration: "none" }}>About</a></li>
        <li><a href="#" style={{ color: "#fff", textDecoration: "none" }}>Contact</a></li>
      </ul>
    </nav>
  )
}

export default Navbar


