import { createContext, useContext, useState, useCallback } from "react";
import { ReservationModal } from "./ReservationModal";

const Ctx = createContext({ openReserve: () => {} });
export const useReserve = () => useContext(Ctx);

export const ReserveProvider = ({ children }) => {
  const [open, setOpen] = useState(false);
  const [preset, setPreset] = useState({});
  const openReserve = useCallback((p = {}) => { setPreset(p); setOpen(true); }, []);
  return (
    <Ctx.Provider value={{ openReserve }}>
      {children}
      <ReservationModal open={open} preset={preset} onClose={() => setOpen(false)} />
    </Ctx.Provider>
  );
};
