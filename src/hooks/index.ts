import { useDispatch, useSelector } from "react-redux";

// Types
import type { TypedUseSelectorHook } from "react-redux";
import type { IAppDispatch, IRootState } from "@redux/store";

// Hooks
import useAuth from "./useAuth";

const useAppDispatch = () => useDispatch<IAppDispatch>();
const useAppSelector: TypedUseSelectorHook<IRootState> = useSelector;

export { useAppDispatch, useAppSelector, useAuth };
