"use client";
import { SubmitEvent, useEffect, useState } from "react";

import { validateEmail, validateReason } from "./utils/validations";

export default function Home() {
  const [email, setEmail] = useState("");
  const [reason, setReason] = useState("");

  const [emailError, setEmailError] = useState("");
  const [reasonError, setReasonError] = useState("");

  const [emailTouched, setEmailTouched] = useState(false);
  const [reasonTouched, setReasonTouched] = useState(false);

  const [submitted, setSubmitted] = useState(false);
  const [pressedSubmit, setPressedSubmit] = useState(false);

  // Real-time validation
  useEffect(() => {
    setEmailError(validateEmail(email));
  }, [email]);

  useEffect(() => {
    setReasonError(validateReason(reason));
  }, [reason]);

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setPressedSubmit(true);

    setEmailTouched(true);
    setReasonTouched(true);

    const emailValidation = validateEmail(email);
    const reasonValidation = validateReason(reason);

    if (!emailValidation && !reasonValidation) {
      setSubmitted(true);
    }
  };

  const getBorderStyle = (error: string, value: string) => {
    if (!value) return "border-gray-400";
    if (error) return "border-red-500";
    return "border-green-500";
  };

  const inputBase =
    "rounded-md border px-4 py-2 text-sm md:text-base outline-none transition-colors";

  const showEmailError = (emailTouched || pressedSubmit) && emailError;

  const showReasonError = (reasonTouched || pressedSubmit) && reasonError;

  return (
    <div className="flex min-h-screen items-center justify-center font-sans">
      <main className="flex min-h-screen w-full max-w-3xl flex-col justify-center items-center p-16">
        <div
          className={`max-w-72 md:max-w-3xl min-w-2xs md:min-w-md bg-white px-6 md:px-16 py-8 md:py-12 rounded-md drop-shadow-md shadow-black/40 transition-all duration-500 ease-out 
            ${submitted ? "animate-card-success" : ""}`}
        >
          <h1 className="font-bold text-xl md:text-2xl">
            Internal Tools Access
          </h1>

          {submitted ? (
            <div className="my-6 text-green-600 font-medium">
              You have been added to the queue.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4 my-6">
              <div className="flex flex-col gap-1">
                <input
                  type="email"
                  placeholder="Enter your business email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onBlur={() => setEmailTouched(true)}
                  className={`${inputBase} ${getBorderStyle(
                    emailError,
                    email,
                  )}`}
                  required
                />

                {/* Error Message */}
                <div
                  className={`text-sm overflow-hidden transition-all duration-300 ${
                    showEmailError
                      ? "max-h-10 opacity-100 mt-1"
                      : "max-h-0 opacity-0"
                  }`}
                >
                  <span className="text-red-500 text-sm">{emailError}</span>
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <textarea
                  placeholder="Why do you need access?"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  onBlur={() => setReasonTouched(true)}
                  rows={4}
                  className={`${inputBase} ${getBorderStyle(
                    reasonError,
                    reason,
                  )}`}
                  required
                />
                <div className="text-sm">
                  <span
                    className={
                      reason.length >= 20 ? "text-green-600" : "text-gray-500"
                    }
                  >
                    {reason.length}/20 characters
                  </span>
                </div>

                {/* Error Message */}
                <div
                  className={`text-sm overflow-hidden transition-all duration-300 ${
                    showReasonError
                      ? "max-h-10 opacity-100 mt-1"
                      : "max-h-0 opacity-0"
                  }`}
                >
                  <span className="text-red-500 text-sm">{reasonError}</span>
                </div>
              </div>

              <button
                type="submit"
                className="bg-black rounded-md py-2 cursor-pointer text-white text-sm md:text-base transition-all duration-200 ease-out hover:scale-[1.03] hover:shadow-lg active:scale-[0.97]"
              >
                Request Access Token
              </button>
            </form>
          )}
        </div>
      </main>
    </div>
  );
}
