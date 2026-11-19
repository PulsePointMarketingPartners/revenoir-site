import { createContext, useContext, useEffect, useState } from "react";
import { http } from "../lib/api";

const Ctx = createContext({ user: null, setUser: () => {}, logout: () => {} });
export const useAuth = () => useContext(Ctx);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  useEffect(() => {
    if (!localStorage.getItem("vrn_token")) { setUser(false); return undefined; }
    http.get("/auth/me").then((r) => setUser(r.data || false)).catch(() => setUser(false));
    return undefined;
  }, []);
  const logout = async () => {
    try { await http.post("/auth/logout"); } catch (e) { /* ignore */ }
    localStorage.removeItem("vrn_token");
    setUser(false);
  };
  return <Ctx.Provider value={{ user, setUser, logout }}>{children}</Ctx.Provider>;
};
