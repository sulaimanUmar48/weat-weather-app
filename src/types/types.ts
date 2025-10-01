import type { User } from "firebase/auth"


// AUTH STORE TYPE
export type AuthStoreState = {
    user: User | null;
    loading: boolean;
    signUp: (email: string, password: string) => Promise<void>;
    logIn: (email: string, password: string) => Promise<void>;
    signOut: () => Promise<void>;
    initializeAuth: () => void
}