function Profile({ user, votedCount }) {
  return (
    <section className="profile-card">
      <div className="profile-avatar">
        {user.charAt(0).toUpperCase()}
      </div>

      <div>
        <span className="profile-label">
          LOGGED IN USER
        </span>

        <h3>{user}</h3>

        <p>
          You have participated in {votedCount} poll(s).
        </p>
      </div>
    </section>
  );
}

export default Profile;
