import { configureStore } from "@reduxjs/toolkit";
import { TypedUseSelectorHook, useDispatch, useSelector } from "react-redux";
import launches from "./slices/launchesSlice";
import watchlist from "./slices/watchlistSlice";
import agencies from "./slices/agenciesSlice";
import ui from "./slices/uiSlice";

export const store = configureStore({
  reducer: { launches, watchlist, agencies, ui },
  middleware: (getDefault) => getDefault({ serializableCheck: false }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;