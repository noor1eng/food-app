"use client";

import axios from "axios";
import { createContext, useContext, useEffect, useState } from "react";
import { API } from "../Api/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    if (storedToken) {
      setToken(storedToken);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    if (!token) {
      setUser(null);
      return;
    }

    let alive = true;
    axios
      .get(`${API}user/me`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        if (alive) setUser(res.data.user || null);
      })
      .catch((err) => {
        if (!alive) return;
        if (err?.response?.status === 401) {
          localStorage.removeItem("token");
          setToken(null);
          setUser(null);
        }
      });

    return () => {
      alive = false;
    };
  }, [token]);

  return (
    <AuthContext.Provider
      value={{
        token,
        setToken,
        user,
        setUser,
        role: user?.role || "user",
        isAdmin: user?.role === "admin",
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  return useContext(AuthContext);
};
