import { Link } from "react-router-dom";
import "../../styles/auth.css";

const UserLogin = () => {
  return (
    <div className="auth-container">
      <div className="auth-form">
        <h2 className="form-title">User Login</h2>
        <form>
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
              placeholder="Enter your password"
              required
            />
          </div>
          <button type="submit" className="submit-btn">
            Login
          </button>
        </form>
        <Link to="/user/register" className="auth-link">
          Don't have an account? Register here
        </Link>
      </div>
    </div>
  );
};

export default UserLogin;
