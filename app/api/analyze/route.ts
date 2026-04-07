import { NextRequest, NextResponse } from "next/server";

export const maxDuration = 60; // Render cold starts can be slow

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const image = formData.get("image") as File | null;

    if (!image) {
      return NextResponse.json(
        { error: "No image provided." },
        { status: 400 },
      );
    }

    const apiBase =
      process.env.RESTYLE_API_URL ?? "https://restyle-api.onrender.com";

    // Forward the image to the Python backend
    const upstream = new FormData();
    upstream.append("image", image);

    const response = await fetch(`${apiBase}/public/analyze`, {
      method: "POST",
      body: upstream,
    });

    if (!response.ok) {
      const text = await response.text();
      console.error("Python API error:", response.status, text);
      return NextResponse.json(
        { error: "Analysis failed. Please try again." },
        { status: 502 },
      );
    }

    const data = await response.json();
    return NextResponse.json(data, { status: 200 });
  } catch (err) {
    console.error("Proxy error:", err);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 },
    );
  }
}
