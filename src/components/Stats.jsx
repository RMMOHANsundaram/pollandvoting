function Stats({ polls }) {

const totalPolls = polls.length;

const totalVotes = polls.reduce(
  (total, poll) =>
    total +
    poll.options.reduce(
      (sum, option) => sum + option.votes,
      0
    ),
  0
);

const categories = new Set(
  polls.map((poll) => poll.category)
).size;

return (
  <section id="stats" className="stats-section">
    <div className="section-title">
      <span>PLATFORM OVERVIEW</span>
      <h2>Voting Statistics</h2>
    </div>

    <div className="stats-grid">

      <div className="stat-card">
        <div className="stat-icon">📊</div>
        <h3>{totalPolls}</h3>
        <p>Total Polls</p>
      </div>

      <div className="stat-card">
        <div className="stat-icon">🗳️</div>
        <h3>{totalVotes}</h3>
        <p>Total Votes</p>
      </div>

      <div className="stat-card">
        <div className="stat-icon">📁</div>
        <h3>{categories}</h3>
        <p>Categories</p>
      </div>

      <div className="stat-card">
        <div className="stat-icon">👥</div>
        <h3>120+</h3>
        <p>Users</p>
      </div>

    </div>
  </section>
);
}

export default Stats;
