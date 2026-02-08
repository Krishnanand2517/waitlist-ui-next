"use client";
import { SubmitEvent, useState } from "react";

import { validateEmail } from "./utils/validations";

export default function Home() {
  const [email, setEmail] = useState("");
  const [reason, setReason] = useState("");
  const [emailError, setEmailError] = useState("");
  const [reasonError, setReasonError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const emailValidationError = validateEmail(email);

    const reasonValidationError =
      reason.trim().length < 20 ? "Reason must be at least 20 characters." : "";

    setEmailError(emailValidationError);
    setReasonError(reasonValidationError);

    if (!emailValidationError && !reasonValidationError) {
      setSubmitted(true);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center font-sans">
      <main className="flex min-h-screen w-full max-w-3xl flex-col justify-center items-center py-32 px-16">
        <div className="max-w-72 md:max-w-3xl md:min-w-md bg-white px-6 md:px-16 py-8 md:py-12 rounded-md drop-shadow-md shadow-black/40">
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
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setEmailError("");
                  }}
                  className="rounded-md border border-gray-400 px-4 py-2 text-sm md:text-base"
                  required
                />
                {emailError && (
                  <span className="text-red-500 text-sm">{emailError}</span>
                )}
              </div>

              <div className="flex flex-col gap-1">
                <textarea
                  placeholder="Why do you need access?"
                  value={reason}
                  onChange={(e) => {
                    setReason(e.target.value);
                    setReasonError("");
                  }}
                  className="rounded-md border border-gray-400 px-4 py-2 text-sm md:text-base"
                  rows={4}
                  required
                />
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">
                    {reason.length} characters
                  </span>
                  {reasonError && (
                    <span className="text-red-500">{reasonError}</span>
                  )}
                </div>
              </div>

              <button
                type="submit"
                className="bg-black rounded-md py-2 cursor-pointer text-white text-sm md:text-base"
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
