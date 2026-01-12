import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // 🔑 ADD THIS

  useEffect(() => {
    const storedUser = localStorage.getItem("jobnest_user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false); // 🔑 auth check finished
  }, []);

  const login = (email) => {
    const userData = { email };
    setUser(userData);
    localStorage.setItem("jobnest_user", JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("jobnest_user");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        loading, // 🔑 expose loading
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
