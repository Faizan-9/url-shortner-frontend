import { useState, useEffect } from "react";

function UrlTable({}) {
  const [long_url, setLongUrl] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    const token = localStorage.getItem("access_token");
    e.preventDefault();
    if (!long_url) return;

    setLoading(true);

    const res = await fetch(
      "https://url-shortner-backend-production-e0f4.up.railway.app/api/url/createShortUrl",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ long_url: long_url }),

        // 🔥 Refresh table after creating
      },
    );

    const result = await res.json();

    setLongUrl("");
    setLoading(false);

    fetchUrls();
  };
  const [urls, setUrls] = useState([]);

  const token = localStorage.getItem("access_token");

  const fetchUrls = async () => {
    const res = await fetch(
      "https://url-shortner-backend-production-e0f4.up.railway.app/api/url/allUrls",
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      },
    );

    const data = await res.json();
    setUrls(data.all_urls || []);
  };
  useEffect(() => {
    fetchUrls();
  }, []);
  return (
    <>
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
      <div className="w-full mx-auto bg-white rounded-xl shadow-md max-[480px]:overflow-x-auto">
        <table className="w-full max-[480px]:min-w[600px]">
          <thead className="bg-gray-200 text-gray-800">
            <tr>
              <th className="p-3 max-[480px]:p-2 text-left max-[480px]:text-sm ">
                Long URL
              </th>
              <th className="p-3 max-[480px]:p-2 text-left max-[480px]:text-sm ">
                Short URL
              </th>
              <th className="p-3 max-[480px]:p-2 text-left max-[480px]:text-sm ">
                Clicks
              </th>
            </tr>
          </thead>
          <tbody>
            {urls.map((url) => (
              <tr key={url.id} className="border-t border-[#535151]">
                <td className="p-3 max-[480px]:p-2 text-md  font-bold max-[480px]:text-sm ">
                  {url.long_url}
                </td>
                <td className="p-3  max-[480px]:p-2 text-blue-600  border-l border-[#535151] max-[480px]:text-sm ">
                  <a
                    href={`https://url-shortner-backend-production-e0f4.up.railway.app/api/url/${url.short_url}`}
                    target="_blank"
                    className="hover:underline"
                  >
                    {`https://url-shortner-backend-production-e0f4.up.railway.app/api/url/${url.short_url}`}
                  </a>
                </td>
                <td className="p-3 max-[480px]:p-2 text-center border-l border-[#535151] max-[480px]:text-sm ">
                  {url.clicks}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default UrlTable;
