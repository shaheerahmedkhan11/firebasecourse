import { auth, googleProvider } from "../config/firebase-config.js";
import {
  createUserWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import { useState } from "react";

export default function Auth() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignUp = async () => {
    try {
      await createUserWithEmailAndPassword(auth, email, password);
    } catch (err) {
      console.error(err);
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="w-full p-8 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl flex flex-col gap-6 text-white transition-all hover:bg-white/10 hover:border-white/20 duration-500 relative overflow-hidden">

      {/* Decorative Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-indigo-500/20 blur-[60px] rounded-full pointer-events-none"></div>

      {/* Header */}
      <div className="text-center relative z-10 mb-2">
        <h2 className="text-2xl font-bold mb-2">Welcome Back</h2>
        <p className="text-white/50 text-sm">
          Sign in to sync your movie universe
        </p>
      </div>

      {/* Email Input */}
      <input
        type="email"
        placeholder="Email address"
        className="w-full px-5 py-3.5 rounded-xl bg-black/40 placeholder-white/40 border border-white/10 outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition relative z-10"
        onChange={(e) => setEmail(e.target.value)}
      />

      {/* Password Input */}
      <input
        type="password"
        placeholder="Password"
        className="w-full px-5 py-3.5 rounded-xl bg-black/40 placeholder-white/40 border border-white/10 outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition relative z-10"
        onChange={(e) => setPassword(e.target.value)}
      />

      {/* Sign Up Button */}
      <button
        onClick={handleSignUp}
        className="w-full py-3.5 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 transition active:scale-[0.98] duration-200 relative z-10"
      >
        Sign In / Sign Up
      </button>

      {/* Divider */}
      <div className="flex items-center gap-3 my-2 relative z-10">
        <div className="flex-1 h-px bg-white/10"></div>
        <span className="text-xs text-white/40 uppercase tracking-widest">or</span>
        <div className="flex-1 h-px bg-white/10"></div>
      </div>

      {/* Google Sign In */}
      <button
        onClick={handleGoogleSignIn}
        className="w-full py-3.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 shadow-sm transition flex items-center justify-center gap-3 relative z-10"
      >
        <img
          src="https://www.svgrepo.com/show/475656/google-color.svg"
          alt="Google"
          className="w-5 h-5"
        />
        Continue with Google
      </button>

      {/* Sign Out */}
      <button
        onClick={handleSignOut}
        className="text-xs text-white/40 hover:text-white mt-1 self-center transition relative z-10"
      >
        Sign out
      </button>
    </div>
  );
}