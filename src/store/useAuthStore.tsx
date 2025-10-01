import { create } from "zustand";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, onAuthStateChanged, signOut} from "firebase/auth";
import { auth } from "../firebase/config"
import type { AuthStoreState } from "../types/types";



export const useAuthStore = create<AuthStoreState>((set) => ({
    user: null,
    loading: true,
    signUp: async(email, password) => {
        await createUserWithEmailAndPassword(auth, email, password)  
    },
    logIn: async(email, password) => {
        await signInWithEmailAndPassword(auth, email, password)
    },
    signOut: async () => {
        await signOut(auth),
        set({user: null})
    },
    initializeAuth: () => {
        onAuthStateChanged(auth, (user) => {
            set({user, loading: false})
        })
    }

}))
