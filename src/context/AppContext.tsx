/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useContext,
  useReducer,
  type PropsWithChildren,
} from 'react';
import { initialSpaces } from '../data/spaces';
import type { Filters, Reservation, WorkSpace } from '../types';

interface AppState {
  spaces: WorkSpace[];
  reservations: Reservation[];
  filters: Filters;
}

const initialState: AppState = {
  spaces: initialSpaces,
  reservations: [],
  filters: { type: 'all', availability: 'all' },
};

type Action =
  | { type: 'RESERVE_SPACE'; payload: { spaceId: number; hours: number } }
  | { type: 'CANCEL_RESERVATION'; payload: { reservationId: string } }
  | { type: 'SET_FILTER_TYPE'; payload: Filters['type'] }
  | { type: 'SET_FILTER_AVAILABILITY'; payload: Filters['availability'] }
  | { type: 'RESET_FILTERS' };

function appReducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'RESERVE_SPACE': {
      const { spaceId, hours } = action.payload;
      const space = state.spaces.find((s) => s.id === spaceId);
      if (!space || !space.available) return state;
      const newReservation: Reservation = {
        id: `res-${Date.now()}-${spaceId}`,
        spaceId,
        spaceName: space.name,
        spaceType: space.type,
        location: space.location,
        hours,
        pricePerHour: space.pricePerHour,
        total: hours * space.pricePerHour,
        createdAt: new Date().toLocaleString('es-CO'),
      };
      return {
        ...state,
        spaces: state.spaces.map((s) =>
          s.id === spaceId ? { ...s, available: false } : s
        ),
        reservations: [...state.reservations, newReservation],
      };
    }
    case 'CANCEL_RESERVATION': {
      const reservation = state.reservations.find(
        (r) => r.id === action.payload.reservationId
      );
      if (!reservation) return state;
      return {
        ...state,
        spaces: state.spaces.map((s) =>
          s.id === reservation.spaceId ? { ...s, available: true } : s
        ),
        reservations: state.reservations.filter(
          (r) => r.id !== action.payload.reservationId
        ),
      };
    }
    case 'SET_FILTER_TYPE':
      return { ...state, filters: { ...state.filters, type: action.payload } };
    case 'SET_FILTER_AVAILABILITY':
      return { ...state, filters: { ...state.filters, availability: action.payload } };
    case 'RESET_FILTERS':
      return { ...state, filters: { type: 'all', availability: 'all' } };
    default:
      return state;
  }
}

export type AppContextValue = {
  state: AppState;
  reserveSpace: (spaceId: number, hours: number) => void;
  cancelReservation: (reservationId: string) => void;
  setFilterType: (type: Filters['type']) => void;
  setFilterAvailability: (availability: Filters['availability']) => void;
  resetFilters: () => void;
  filteredSpaces: WorkSpace[];
  summary: {
    totalSpaces: number;
    availableSpaces: number;
    activeReservations: number;
    totalRevenue: number;
  };
};

export const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppContextProvider({ children }: PropsWithChildren) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  const reserveSpace = (spaceId: number, hours: number) =>
    dispatch({ type: 'RESERVE_SPACE', payload: { spaceId, hours } });

  const cancelReservation = (reservationId: string) =>
    dispatch({ type: 'CANCEL_RESERVATION', payload: { reservationId } });

  const setFilterType = (type: Filters['type']) =>
    dispatch({ type: 'SET_FILTER_TYPE', payload: type });

  const setFilterAvailability = (availability: Filters['availability']) =>
    dispatch({ type: 'SET_FILTER_AVAILABILITY', payload: availability });

  const resetFilters = () => dispatch({ type: 'RESET_FILTERS' });

  const filteredSpaces = state.spaces.filter((space) => {
    const matchesType = state.filters.type === 'all' || space.type === state.filters.type;
    const matchesAvailability =
      state.filters.availability === 'all' ||
      (state.filters.availability === 'available' && space.available) ||
      (state.filters.availability === 'unavailable' && !space.available);
    return matchesType && matchesAvailability;
  });

  const summary = {
    totalSpaces: state.spaces.length,
    availableSpaces: state.spaces.filter((s) => s.available).length,
    activeReservations: state.reservations.length,
    totalRevenue: state.reservations.reduce((acc, r) => acc + r.total, 0),
  };

  const value: AppContextValue = {
    state,
    reserveSpace,
    cancelReservation,
    setFilterType,
    setFilterAvailability,
    resetFilters,
    filteredSpaces,
    summary,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppContext must be used inside AppContextProvider');
  return ctx;
}
