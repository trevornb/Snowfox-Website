import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

type Atmosphere = {
  club: boolean;
  toggleClub: () => void;
};

const AtmosphereContext = createContext<Atmosphere | null>(null);

export function AtmosphereProvider({ children }: { children: ReactNode }) {
  const [club, setClub] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setClub(localStorage.getItem("snowfox-club") === "1");
    setReady(true);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.mode = club ? "club" : "room";
    if (ready) localStorage.setItem("snowfox-club", club ? "1" : "0");
  }, [club, ready]);

  return (
    <AtmosphereContext.Provider value={{ club, toggleClub: () => setClub((value) => !value) }}>
      {children}
    </AtmosphereContext.Provider>
  );
}

export function useAtmosphere() {
  const value = useContext(AtmosphereContext);
  if (!value) throw new Error("useAtmosphere must be used inside AtmosphereProvider");
  return value;
}
