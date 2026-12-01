import { useState } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { auth } from "../../firebase";

export default function AuthForm() {
  const [mode, setMode] = useState("login");
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [firebaseError, setFirebaseError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Enter a valid email address.";
    }

    if (!formData.password) {
      newErrors.password = "Password is required.";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters.";
    }

    if (mode === "signup" && formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match.";
    }

    return newErrors;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFirebaseError("");

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    setLoading(true);

    try {
      if (mode === "signup") {
        await createUserWithEmailAndPassword(
          auth,
          formData.email,
          formData.password
        );
      } else {
        await signInWithEmailAndPassword(
          auth,
          formData.email,
          formData.password
        );
      }
    } catch (error) {
      if (error.code === "auth/email-already-in-use") {
        setFirebaseError("This email is already registered. Please log in.");
      } else if (error.code === "auth/invalid-credential") {
        setFirebaseError("Invalid email or password.");
      } else if (error.code === "auth/weak-password") {
        setFirebaseError("Password must be at least 6 characters.");
      } else {
        setFirebaseError("Authentication failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-900 p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-2xl border border-slate-700 bg-slate-800 p-8"
      >
        <h1 className="mb-6 text-2xl font-bold text-emerald-400">
          {mode === "signup" ? "Create Account" : "Welcome Back"}
        </h1>

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className="mb-1 w-full rounded-lg border border-slate-600 bg-slate-900 px-4 py-3 text-white outline-none focus:border-emerald-500"
        />

        {errors.email && (
          <p className="mb-3 text-sm text-red-400">{errors.email}</p>
        )}

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          className="mb-1 w-full rounded-lg border border-slate-600 bg-slate-900 px-4 py-3 text-white outline-none focus:border-emerald-500"
        />

        {errors.password && (
          <p className="mb-3 text-sm text-red-400">{errors.password}</p>
        )}

        {mode === "signup" && (
          <>
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleChange}
              className="mb-1 w-full rounded-lg border border-slate-600 bg-slate-900 px-4 py-3 text-white outline-none focus:border-emerald-500"
            />

            {errors.confirmPassword && (
              <p className="mb-3 text-sm text-red-400">
                {errors.confirmPassword}
              </p>
            )}
          </>
        )}

        {firebaseError && (
          <p className="mb-3 rounded-lg bg-red-900/40 p-3 text-sm text-red-300">
            {firebaseError}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="mt-2 w-full rounded-lg bg-emerald-600 px-4 py-3 font-semibold text-white hover:bg-emerald-700 disabled:opacity-60"
        >
          {loading
            ? "Please wait..."
            : mode === "signup"
            ? "Sign Up"
            : "Log In"}
        </button>

        <p className="mt-4 text-center text-sm text-slate-300">
          {mode === "signup"
            ? "Already have an account?"
            : "Need an account?"}{" "}
          <button
            type="button"
            onClick={() => setMode(mode === "signup" ? "login" : "signup")}
            className="font-semibold text-emerald-400 hover:underline"
          >
            {mode === "signup" ? "Log In" : "Sign Up"}
          </button>
        </p>
      </form>
    </div>
  );
}