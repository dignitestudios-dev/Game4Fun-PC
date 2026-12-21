"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./logo";
import { cn } from "@/lib/utils";
import NewsletterSubscribe from "./newsletter-subscribe";

const HIDDEN_NEWSLETTER_ROUTES = [
  "/cart",
  "/checkout",
  "/review-order",
  "/orders",
  "/profile",
  "/settings",
  "/privacy-policy",
  "/terms-conditions",
];

function Footer() {
  const pathname = usePathname();
  const showNewsletter = !HIDDEN_NEWSLETTER_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
  );

  return (
    <footer
      className={cn(
        "w-full pb-8 px-6 md:px-14 relative overflow-hidden",
        showNewsletter ? "pt-20 md:pt-28" : "pt-36"
      )}
    >
      {/* Bottom Left Gradient */}
      <div
        className={cn(
          "bg-[url(/images/bottom-left-gradient-bg.png)]",
          "md:block hidden z-0 absolute -bottom-20 left-0",
          "bg-no-repeat bg-contain w-[100%] h-[300px]"
        )}
      />

      {/* Bottom Right Gradient */}
      <div
        className={cn(
          "bg-[url(/images/bottom-right-gradient-bg.png)]",
          "md:block hidden z-0 absolute -bottom-28 right-0",
          "bg-no-repeat bg-contain w-[50%] h-[250px]"
        )}
      />

      {showNewsletter && (
        <div className="relative z-40 mb-12">
          <NewsletterSubscribe />
        </div>
      )}

      <div className="relative z-40 flex flex-wrap gap-4 w-full justify-center md:justify-between items-center pt-4 border-t border-[#FFFFFF14]">
        <div>
          <h1 className="text-center text-white/80">
            © 2025 - Game4Fun - All Rights Reserved.
          </h1>
        </div>

        <Logo />

        <div className="flex flex-wrap justify-center gap-4 z-40">
          <Link href={"/privacy-policy"} className="text-white hover:text-purple-400 transition">
            Privacy Policy
          </Link>
          <Link href={"/terms-conditions"} className="text-white hover:text-purple-400 transition">
            Terms & Conditions
          </Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
