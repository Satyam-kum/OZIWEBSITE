import { useEffect, useState } from "react";
import API from "../services/api";
import Loader from "../components/common/Loader";

function Profile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await API.get("/auth/profile");
        setUser(res.data);
        setLoading(false);
      } catch (err) {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  if (loading) return <Loader />;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Profile</h2>
      <p><b>Name:</b> {user?.name}</p>
      <p><b>Email:</b> {user?.email}</p>

      {/* Future Enhancements */}
      <button>Edit Profile</button>
      <button style={{ marginLeft: "10px" }}>Delete Account</button>
    </div>
  );
}

export default Profile;
