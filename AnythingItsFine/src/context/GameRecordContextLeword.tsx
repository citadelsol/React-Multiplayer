import {
    createContext,
    useCallback,
    useContext,
    useState,
    type PropsWithChildren,
} from "react";


export const gameRecords: GameRecordLW[] = [];

// Instead of calling this Entry, give it a name that makes sense for YOUR data
// Ex: Pokemon, Car, Review, etc.
export type GameRecordLW = {
  id: string;
  status: string;
  user: string;
  game: string;
  guess1: string;
  guess2: string;
  guess3: string;
  guess4: string;
  guess5: string;
  guess6: string;
};



// Everywhere that you see Entry or Entries, replace that with the appropriate 
// word for YOUR data type
type GameRecordLWContextValue = {
  gameRecord: GameRecordLW[];
  setRecords: (record: GameRecordLW) => void;
  setGameRecords: (records: GameRecordLW[]) => void;
};

const GameRecordLWContext = createContext<GameRecordLWContextValue | undefined>(
  undefined,
);

export function GameRecordLWProvider({ children }: PropsWithChildren) {
  const [gameRecord, setGameRecords] = useState<GameRecordLW[]>([]);


  const setRecords = useCallback((gameRecord: GameRecordLW) => {
    setGameRecords((gameRecords) => [...gameRecords, gameRecord]);
  }, []);


  return (
    <GameRecordLWContext.Provider value={{ gameRecord, setRecords, setGameRecords}}>
      {children}
    </GameRecordLWContext.Provider>
  );
}


export function useGameRecordsLW() {
  const context = useContext(GameRecordLWContext);

  if (!context) {
    throw new Error("useEntries must be used inside EntriesProvider");
  }

  return context;
}
