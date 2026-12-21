export function Experience() {
  return (
    <section id="experience">
      <h2>Experience</h2>
      <article id="drone-ranger" className="role">
        <div>Nov 2026 – Present</div>
        <div>
          <h3>Research Assistant</h3>
          <strong>Northeastern University · Drone Ranger</strong>
          <p>I built a planner that uses depth images to route a PX4 drone around obstacles in Isaac Sim. Projecting camera rays onto the ground reduced target localization error from 4.91 m to 0.08 m at a simulated range of 24.8 m.</p>
          <figure className="flight">
            <img loading="lazy" width="1280" height="720" src={import.meta.env.BASE_URL + "drone.jpg"} alt="Drone navigating a simulated forest course" />
            <figcaption>Isaac Sim · Autonomous flight through a simulated obstacle course</figcaption>
          </figure>
          <details>
            <summary>Research details</summary>
            <p>I started contributing in summer 2026. The planner recalculates its route as new obstacles appear. Tracking pauses if detections expire or the flight controller clock stalls. These results cover simulation only.</p>
          </details>
        </div>
      </article>
      <article className="role">
        <div>Teaching</div>
        <div><h3>Teaching Assistant</h3><strong>Northeastern University · Programming Design Paradigm</strong></div>
      </article>
      <article className="role">
        <div>Sep 2024 – Jun 2025</div>
        <div>
          <h3>Programmer Analyst Trainee</h3>
          <strong>Cognizant · Hyderabad, India</strong>
          <p>I shipped Spring Boot and React features for a healthcare compliance platform. Endpoint profiling and SQL optimization reduced REST API latency by 30%.</p>
        </div>
      </article>
    </section>
  );
}
