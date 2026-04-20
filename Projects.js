export default function Projects() {
  return (
    <section id="projects">
      <div className="section-label">My Work</div>
      <h2>Featured Projects</h2>

      <div className="grid">
        <div class="card">
            <h3>📊 Employee Management System</h3>
            <p>Built a full CRUD application to manage employee details like salary, position, and skills using JavaScript and backend integration. Features include data validation, search, and sorting capabilities.</p>
        </div>

        <div class="card">
            <h3>📦 Order Processing System</h3>
            <p>Implemented Queue, Stack, and Linked List data structures to simulate real-world order handling and tracking with efficient algorithms.</p>
        </div>

        <div class="card">
            <h3>🌤️ Weather Application</h3>
            <p>Developed a weather app that fetches real-time weather data using APIs and displays temperature, conditions, and location-based updates with an intuitive interface.</p>
        </div>

        <div class="card">
            <h3>📈 Grade Calculator App</h3>
            <p>Created an application to calculate student grades based on marks input, including percentage calculations and performance evaluation with detailed analytics.</p>
        </div>

        <div class="card">
            <h3>⚡ Real-Time App (SSE)</h3>
            <p>Built a real-time application using Server-Sent Events for live data updates between server and client with optimized performance.</p>
        </div>

        <div class="card">
            <h3>🔧 Additional Projects</h3>
            <p>Various other web projects exploring different technologies, frameworks, and development methodologies to enhance my skillset.</p>
        </div>
      </div>
    </section>
  );
}