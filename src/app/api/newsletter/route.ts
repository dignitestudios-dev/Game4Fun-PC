import { NextRequest, NextResponse } from "next/server";

const NEWSLETTER_SCRIPT_URL =
  process.env.NEWSLETTER_SCRIPT_URL ||
  "https://script.google.com/macros/s/AKfycbySRh-Ut0cm34I6VIhyhpzEkoa1KuLZLbUmyV4f9n-TuLGEyOOSImzaZSm3btlTBOSP/exec";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const email = String(body?.email || "").trim().toLowerCase();
    const status = String(body?.status || "Subscribed").trim();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Valid email is required" },
        { status: 400 }
      );
    }

    const response = await fetch(NEWSLETTER_SCRIPT_URL, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
      body: JSON.stringify({ email, status }),
      redirect: "follow",
    });

    const text = await response.text();
    let data: {
      ok?: boolean;
      duplicate?: boolean;
      message?: string;
      error?: string;
    };

    try {
      data = JSON.parse(text);
    } catch {
      return NextResponse.json(
        {
          ok: false,
          error: "Unexpected response from newsletter service",
        },
        { status: 502 }
      );
    }

    if (!response.ok || data.ok === false) {
      return NextResponse.json(
        {
          ok: false,
          error: data.error || "Failed to subscribe. Please try again.",
        },
        { status: response.ok ? 400 : response.status }
      );
    }

    return NextResponse.json({
      ok: true,
      duplicate: Boolean(data.duplicate),
      message: data.message || "Subscribed",
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to process subscription";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
