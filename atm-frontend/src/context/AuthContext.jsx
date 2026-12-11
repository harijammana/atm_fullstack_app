import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [account, setAccount] = useState(() => {
    const saved = localStorage.getItem("atm_account");
    return saved ? JSON.parse(saved) : null;
  });

  const loginUser = (accountData) => {
    setAccount(accountData);
    localStorage.setItem("atm_account", JSON.stringify(accountData));
  };

  const updateAccount = (updatedData) => {
    setAccount(updatedData);
    localStorage.setItem("atm_account", JSON.stringify(updatedData));
  };

  const logoutUser = () => {
    setAccount(null);
    localStorage.removeItem("atm_account");
  };

  return (
    <AuthContext.Provider value={{ account, loginUser, updateAccount, logoutUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);