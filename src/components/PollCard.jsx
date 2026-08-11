function PollCard({ poll, onVote, voted }) {

  const totalVotes = poll.options.reduce(
    (total, option) => total + option.votes,
    0
  );

  return (
    <div className="poll-card">

      <div className="poll-header">
        <span className="category">
          {poll.category}
        </span>

        <span className="poll-votes">
          {totalVotes} votes
        </span>
      </div>

      <h3>{poll.question}</h3>

      <p className="creator">
        Created by {poll.creator}
      </p>

      <div className="poll-options">

        {poll.options.map((option) => {

          const percentage =
            totalVotes === 0
              ? 0
              : Math.round((option.votes / totalVotes) * 100);

          return (
            <button
              key={option.id}
              className={`vote-option ${
                voted ? "disabled-option" : ""
              }`}
              onClick={() => onVote(poll.id, option.id)}
              disabled={voted}
            >

              <div className="option-info">
                <span>{option.text}</span>
                <strong>{percentage}%</strong>
              </div>

              <div className="progress-bar">
                <div
                  className="progress"
                  style={{
                    width: `${percentage}%`
                  }}
                />
              </div>

            </button>
          );
        })}

      </div>

      {voted && (
        <div className="voted-message">
          ✓ You have voted in this poll
        </div>
      )}

    </div>
  );
}

export default PollCard;

