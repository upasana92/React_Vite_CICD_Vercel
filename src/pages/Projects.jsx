const projects = [
  { title: "E-commerce App", desc: "React shopping app with cart" },
  { title: "Chat App", desc: "Realtime chat using Firebase" },
  { title: "Dashboard", desc: "Admin dashboard with charts" }
]

export default function Projects() {
  return (
    <div className="container">
      <h1>Projects</h1>
      <div className="grid">
        {projects.map((p, i) => (
          <div key={i} className="card">
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
