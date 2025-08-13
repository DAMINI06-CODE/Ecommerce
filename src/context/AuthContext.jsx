import React, { createContext, useContext, useEffect, useState } from "react";
import api from "../api/axios";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // On mount, hydrate from localStorage and optionally refresh profile
  useEffect(() => {
    try {
      const saved = localStorage.getItem("user");
      const token = localStorage.getItem("token");
      if (saved && token) {
        setUser(JSON.parse(saved));
        // try to refresh silently
        refreshProfile().catch(() => {});
      }
    } catch {}
  }, []);

  const login = async (email, password) => {
    const { data } = await api.post("/login", { email, password });
    // expected: { success, _id, name, email, token, location }
    setUser({ _id: data._id, name: data.name, email: data.email, address: data.location?.city || "", location: data.location });
    localStorage.setItem("user", JSON.stringify({ _id: data._id, name: data.name, email: data.email, address: data.location?.city || "", location: data.location }));
    localStorage.setItem("token", data.token);
    return data;
  };

  const signup = async (name, email, password) => {
    const { data } = await api.post("/register", { name, email, password });
    setUser({ _id: data._id, name: data.name, email: data.email, address: data.location?.city || "", location: data.location });
    localStorage.setItem("user", JSON.stringify({ _id: data._id, name: data.name, email: data.email, address: data.location?.city || "", location: data.location }));
    localStorage.setItem("token", data.token);
    return data;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
    localStorage.removeItem("token");
  };

  const refreshProfile = async () => {
    const { data } = await api.get("/profile");
    const merged = { 
      _id: data._id, 
      name: data.name, 
      email: data.email, 
      address: data.address || data.location?.city || "", 
      addresses: data.addresses || [],
      location: data.location 
    };
    setUser(merged);
    localStorage.setItem("user", JSON.stringify(merged));
    return merged;
  };

  const updateProfile = async (updates) => {
    const { data } = await api.put("/profile", updates);
    const merged = { 
      _id: data._id, 
      name: data.name, 
      email: data.email, 
      address: data.address || data.location?.city || "", 
      addresses: data.addresses || [],
      location: data.location 
    };
    setUser(merged);
    localStorage.setItem("user", JSON.stringify(merged));
    return merged;
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, updateProfile, refreshProfile }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
