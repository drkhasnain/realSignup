
import { useContext } from "react";
import AuthContext from "../../context/AuthContext";
import "./MyProfile.css";

const MyProfile = () => {
  const { user } = useContext(AuthContext);

  return (
    <div className="my-profile-page">
      <h1>My Profile</h1>

      <div className="profile-card">
        <div className="profile-avatar">
          {user?.fullName?.slice(0, 1).toUpperCase()}
        </div>

        <h2>{user?.fullName}</h2>

        <div className="profile-info">
          <div className="profile-field">
            <label>Full Name</label>
            <p>{user?.fullName}</p>
          </div>

          <div className="profile-field">
            <label>Email Address</label>
            <p>{user?.email}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyProfile;
