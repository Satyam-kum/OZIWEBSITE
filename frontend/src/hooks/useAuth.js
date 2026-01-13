import { useState } from "react";
import API from "../services/api";

export default function useAuth() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const login = async (email, password) => {
    try {
      setLoading(true);
      const res = await API.post("/auth/login", { email, password });
      localStorage.setItem("token", res.data.token);
      setLoading(false);
      return true;
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
      setLoading(false);
      return false;
    }
  };

  const register = async (name, email, password) => {
    try {
      setLoading(true);
      await API.post("/auth/register", { name, email, password });
      setLoading(false);
      return true;
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
      setLoading(false);
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
  };

  return { login, register, logout, loading, error };
}
