import { useState } from "react";

function UrlForm({}) {
  const [long_url, setLongUrl] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!long_url) return;

    setLoading(true);

    const res = await fetch(
      "https://url-shortner-backend-production-e0f4.up.railway.app/api/url/createShortUrl",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ long_url: long_url }),
      },
    );

    const result = await res.json();

    setLongUrl("");
    setLoading(false);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-xl shadow-md max-w-2xl mx-auto mb-6 flex gap-3"
    >
      <input
        type="text"
        placeholder="Place your long URL here"
        value={long_url}
        onChange={(e) => setLongUrl(e.target.value)}
        className="flex-1 border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <button
        type="submit"
        disabled={loading}
        className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-900 transition"
      >
        {loading ? "Shortening..." : "Shorten"}
      </button>
    </form>
  );
}

export default UrlForm;
