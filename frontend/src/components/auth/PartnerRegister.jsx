import { Link } from "react-router-dom";
import "../../styles/auth.css";

const PartnerRegister = () => {
  return (
    <div className="auth-container">
      <div className="auth-form">
        <h2 className="form-title">Food Partner Registration</h2>
        <form>
          <div className="form-group">
            <label htmlFor="businessName">Business Name</label>
            <input
              type="text"
              id="businessName"
              name="businessName"
              placeholder="Enter your business name"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="email">Business Email</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your business email"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="phone">Contact Number</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              placeholder="Enter contact number"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="address">Business Address</label>
            <input
              type="text"
              id="address"
              name="address"
              placeholder="Enter business address"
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
            Register as Partner
          </button>
        </form>
        <Link to="/partner/login" className="auth-link">
          Already have a partner account? Login here
        </Link>
      </div>
    </div>
  );
};

export default PartnerRegister;
