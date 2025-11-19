import { useState } from "react";

export default function Home() {
  const [url, setUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");

  async function submit(e: any) {
    e.preventDefault();
    const res = await fetch("/api/shorten", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url })
    });
    const data = await res.json();
    setShortUrl(data.shortUrl);
  }

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-2xl mb-4 font-bold">URL Shortener</h1>

      <form onSubmit={submit} className="flex gap-2">
        <input
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="Enter long URL"
          className="border p-2 flex-1"
        />
        <button className="bg-black text-white px-4">Shorten</button>
      </form>

      {shortUrl && (
        <p className="mt-4">
          Short URL:{" "}
          <a className="text-blue-600" href={shortUrl}>{shortUrl}</a>
        </p>
      )}
    </div>
  );
}
