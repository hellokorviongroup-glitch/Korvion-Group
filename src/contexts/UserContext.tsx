import React, { createContext, useContext, useEffect, useState } from 'react';

type UserType = 'creator' | 'brand' | null;

interface UserContextType {
  userType: UserType;
  setUserType: (type: UserType) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [userType, setUserTypeState] = useState<UserType>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('userType');
      if (saved === 'creator' || saved === 'brand') return saved;
    }
    return null;
  });

  const setUserType = (type: UserType) => {
    setUserTypeState(type);
    if (type) {
      localStorage.setItem('userType', type);
    } else {
      localStorage.removeItem('userType');
    }
  };

  return (
    <UserContext.Provider value={{ userType, setUserType }}>
      {children}
    </UserContext.Provider>
  );
}

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) throw new Error('useUser must be used within UserProvider');
  return context;
};
