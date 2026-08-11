function Navbar({ user, onLogout }) {
  return (
    <nav className="navbar">

      <div className="brand">
        <div className="brand-logo">PV</div>

        <div>
          <h2>Poll<span>Vote</span></h2>
          <small>Online Voting Platform</small>
        </div>
      </div>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#polls">Polls</a>
        <a href="#create">Create Poll</a>
        <a href="#stats">Statistics</a>
      </div>

      <div className="user-area">
        <div className="user-avatar">
          {user.charAt(0).toUpperCase()}
        </div>

        <span>{user}</span>

        <button onClick={onLogout}>
          Logout
        </button>
      </div>

    </nav>
  );
}

export default Navbar;
