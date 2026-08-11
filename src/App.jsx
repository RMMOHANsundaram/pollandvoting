import { useState } from "react";

import Navbar from "./components/Navbar";
import PollList from "./components/PollList";
import CreatePoll from "./components/CreatePoll";
import Stats from "./components/Stats";
import Profile from "./components/Profile";

import initialPolls from "./data/polls";

function App() {

  const [user, setUser] = useState("");

  const [loginName, setLoginName] = useState("");

  const [polls, setPolls] = useState(initialPolls);

  const [votedPolls, setVotedPolls] = useState([]);

  const [search, setSearch] = useState("");

  const [category, setCategory] = useState("All");

  const login = (event) => {
    event.preventDefault();

    if (!loginName.trim()) {
      return;
    }

    setUser(loginName.trim());
  };

  const logout = () => {
    setUser("");
    setLoginName("");
    setVotedPolls([]);
  };

  const vote = (pollId, optionId) => {
    if (votedPolls.includes(pollId)) {
      return;
    }

    setPolls((currentPolls) =>
      currentPolls.map((poll) => {

        if (poll.id !== pollId) {
          return poll;
        }

        return {
          ...poll,

          options: poll.options.map((option) => {

            if (option.id !== optionId) {
              return option;
            }

            return {
              ...option,
              votes: option.votes + 1
            };

          })
        };
      })
    );

    setVotedPolls((current) => [
      ...current,
      pollId
    ]);
  };

  const createPoll = (pollData) => {
    const newPoll = {
      id: Date.now(),

      question: pollData.question,

      category: pollData.category,

      creator: user,

      options: pollData.options.map(
        (option, index) => ({
          id: index + 1,
          text: option,
          votes: 0
        })
      )
    };

    setPolls((current) => [
      newPoll,
      ...current
    ]);

    alert("Poll created successfully!");
  };

  const categories = [
    "All",
    ...new Set(
      polls.map((poll) => poll.category)
    )
  ];

  const filteredPolls = polls.filter((poll) => {
    const matchesSearch =
      poll.question
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" ||
      poll.category === category;

    return matchesSearch && matchesCategory;
  });

  if (!user) {
    return (
      <div className="login-page">

        <div className="login-container">

          <div className="login-logo">
            PV
          </div>

          <h1>Welcome to PollVote</h1>

          <p>
            A simple and powerful online polling platform.
          </p>

          <form onSubmit={login}>

            <label htmlFor="login-name">Your Name</label>

            <input
              id="login-name"
              type="text"
              value={loginName}
              onChange={(event) =>
                setLoginName(event.target.value)
              }
              placeholder="Enter your name"
            />

            <button type="submit">
              Continue
            </button>

          </form>

        </div>

      </div>
    );
  }

  return (
    <div className="app">

      <Navbar
        user={user}
        onLogout={logout}
      />

      <main>

        <section
          id="home"
          className="hero"
        >

          <div className="hero-content">

            <span className="hero-tag">
              ONLINE VOTING PLATFORM
            </span>

            <h1>
              Your opinion.
              <br />
              Your <span>vote.</span>
            </h1>

            <p>
              Participate in polls, share your opinion,
              and discover what the community thinks.
            </p>

            <a
              href="#polls"
              className="hero-button"
            >
              Explore Polls →
            </a>

          </div>

          <div className="hero-card">

            <div className="hero-card-icon">
              🗳️
            </div>

            <h3>
              Make Your Voice Count
            </h3>

            <p>
              Every vote contributes to the
              community results.
            </p>

          </div>

        </section>

        <Profile
          user={user}
          votedCount={votedPolls.length}
        />

        <section
          id="polls"
          className="poll-section"
        >

          <div className="section-title">

            <span>PARTICIPATE</span>

            <h2>Active Polls</h2>

            <p>
              Choose an option and cast your vote.
            </p>

          </div>

          <div className="filters">

            <input
              type="text"
              placeholder="Search polls..."
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
            />

            <div className="category-buttons">

              {categories.map((item) => (

                <button
                  key={item}
                  className={
                    category === item
                      ? "active-filter"
                      : ""
                  }
                  onClick={() =>
                    setCategory(item)
                  }
                >
                  {item}
                </button>

              ))}

            </div>

          </div>

          <PollList
            polls={filteredPolls}
            onVote={vote}
            votedPolls={votedPolls}
          />

        </section>

        <Stats polls={polls} />

        <CreatePoll
          onCreate={createPoll}
        />

      </main>

      <footer>
        <h3>PollVote</h3>

        <p>
          React Poll & Voting Application
        </p>

        <small>
          Built for Modern Web Technology
          & Jenkins Deployment Experiment
        </small>
      </footer>

    </div>
  );
}

export default App;
