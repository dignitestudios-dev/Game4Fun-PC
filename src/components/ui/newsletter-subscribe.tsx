"use client";

import React, { useState } from "react";
import { Loader2, Mail, CheckCircle2 } from "lucide-react";
import toast from "react-hot-toast";
import ArrowIcon from "@/components/icons/arrow-icon";
import GradientUnderlineTitle from "@/components/ui/gradient-underlined-title";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const TOAST_STYLE = {
  border: "2px solid #d744d9",
  background: "black",
  color: "white",
  padding: "16px",
};

function NewsletterSubscribe() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setStatusMsg(null);

    const normalizedEmail = email.trim().toLowerCase();
    if (!normalizedEmail || !EMAIL_REGEX.test(normalizedEmail)) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: normalizedEmail,
          status: "Subscribed",
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.ok) {
        const message = data.error || "Unable to subscribe right now.";
        setErrorMsg(message);
        toast.error(message, { style: TOAST_STYLE });
        return;
      }

      if (data.duplicate) {
        const message = data.message || "Already subscribed";
        setStatusMsg("You're already subscribed to our newsletter.");
        toast.success(message, {
          style: TOAST_STYLE,
          iconTheme: {
            primary: "#d744d9",
            secondary: "black",
          },
        });
      } else {
        setEmail("");
        setStatusMsg("Thanks for subscribing! Welcome to Game4FunPCs.");
        toast.success("Subscribed to newsletter!", {
          style: TOAST_STYLE,
          iconTheme: {
            primary: "#d744d9",
            secondary: "black",
          },
        });
      }
    } catch {
      const message = "Network error. Please try again.";
      setErrorMsg(message);
      toast.error(message, { style: TOAST_STYLE });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative z-40 w-full rounded-2xl p-[1px] bg-[linear-gradient(to_right,#C100FF4D,#FFFFFF1A,#FFBE964D)]">
      <div className="w-full rounded-2xl bg-[#141414]/90 backdrop-blur-md px-6 py-8 md:px-10 md:py-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
        <div className="max-w-xl space-y-3">
          <span className="text-gradient text-xs md:text-sm tracking-widest uppercase font-semibold">
            Newsletter
          </span>
          <h2 className="text-2xl md:text-3xl font-semibold text-white leading-snug">
            Subscribe for{" "}
            <GradientUnderlineTitle
              title="Exclusive Drops"
              classname="text-2xl md:text-3xl"
            />
          </h2>
          <p className="text-[#A3A3A3] text-sm md:text-base">
            Get custom PC build alerts, hardware benchmarks, and special offers
            delivered straight to your inbox.
          </p>
        </div>

        <div className="w-full lg:w-[46%]">
          <form
            onSubmit={handleSubscribe}
            noValidate
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
          >
            <div className="relative flex-1">
              <Mail className="w-4 h-4 text-[#FFFFFF66] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errorMsg) setErrorMsg(null);
                  if (statusMsg) setStatusMsg(null);
                }}
                placeholder="Enter your email address"
                aria-label="Email address for newsletter"
                disabled={isLoading}
                className="w-full pl-11 pr-4 py-3 rounded-full bg-[#1d1d1d] border border-[#FFFFFF36] text-white placeholder-[#FFFFFF55] focus:outline-none focus:border-purple-500 transition disabled:opacity-60"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="relative inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[linear-gradient(to_right,#C100FF,#FFBE96)] text-white font-semibold text-sm uppercase tracking-wide cursor-pointer hover:opacity-90 transition disabled:opacity-60 disabled:cursor-not-allowed shrink-0"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Subscribing...</span>
                </>
              ) : (
                <>
                  <span>Subscribe</span>
                  <span className="w-5 h-5 flex items-center justify-center">
                    <ArrowIcon />
                  </span>
                </>
              )}
            </button>
          </form>

          {errorMsg && (
            <p className="mt-2.5 text-sm text-red-400 pl-2">{errorMsg}</p>
          )}
          {statusMsg && !errorMsg && (
            <p className="mt-2.5 text-sm text-[#FFBE96] flex items-center gap-1.5 pl-2">
              <CheckCircle2 className="w-4 h-4 text-[#d744d9] shrink-0" />
              <span>{statusMsg}</span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default NewsletterSubscribe;
