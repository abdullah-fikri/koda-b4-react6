import React, { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet";

export const SearchPage = () => {
  const [searchParams] = useSearchParams();
  const [result, setResult] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const query = searchParams.get("q");
    if (query) {
      fetch("/data/article.json")
        .then((res) => res.json())
        .then((data) => {
          const found = data.filter((o) =>
            o.title.toLowerCase().includes(query.toLowerCase())
          );
          setResult(found);
        })
        .catch((err) => console.error("Fetch gagal:", err));
    }
  }, [searchParams]);

  if (!result) return <p className="text-center mt-10">Loading...</p>;

  return (
    <>
      <Helmet>
        <title>Hasil Pencarian</title>
      </Helmet>

      <div className="px-5 md:px-20 py-5">
        <h1 className="text-2xl md:text-4xl font-semibold mb-6">
          Hasil Pencarian: "{searchParams.get("q")}"
        </h1>

        {result.length === 0 ? (
          <p className="text-center text-gray-600 mt-10">
            Tidak ada artikel yang cocok.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
            {result.map((article) => (
              <div
                key={article.id}
                onClick={() =>
                  navigate(`/article/${article.author}/${article.slug}`)
                }
                className="p-4 md:p-6 rounded-lg shadow hover:shadow-lg transition cursor-pointer flex flex-col"
              >
                <img
                  src={article.image}
                  alt={article.title}
                  className="mb-3 w-full h-48 object-cover rounded"
                />
                <h2 className="font-medium text-xl md:text-2xl mb-1">
                  {article.title}
                </h2>
                <p className="font-light text-sm md:text-base">
                  {article.description}
                </p>
                <div className="flex flex-row items-center gap-2 mt-2 text-xs md:text-sm text-gray-600">
                  <div className="h-4 w-4 rounded-full bg-gray-400"></div>
                  <span>
                    {article.author} • {article.date} • {article.readTime}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};
