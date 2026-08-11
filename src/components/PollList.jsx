import PollCard from "./PollCard";

function PollList({ polls, onVote, votedPolls }) {

if (polls.length === 0) {
  return (
    <div className="empty">
      <h3>No polls found</h3>
      <p>Try another search or category.</p>
    </div>
  );
}

return (
  <div className="poll-grid">
    {polls.map((poll) => (
      <PollCard
        key={poll.id}
        poll={poll}
        onVote={onVote}
        voted={votedPolls.includes(poll.id)}
      />
    ))}
  </div>
);
}

export default PollList;
