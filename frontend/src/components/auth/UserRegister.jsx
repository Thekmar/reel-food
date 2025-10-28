import { Link } from "react-router-dom";
import "../../styles/auth.css";

const UserRegister = () => {
  return (
    <div className="auth-container">
      <div className="auth-form">
        <h2 className="form-title">User Registration</h2>
        <form>
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Enter your full name"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Create a password"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              placeholder="Confirm your password"
              required
            />
          </div>
          <button type="submit" className="submit-btn">
            Register
          </button>
        </form>
        <Link to="/user/login" className="auth-link">
          Already have an account? Login here
        </Link>
      </div>
    </div>
  );
};

export default UserRegister;
