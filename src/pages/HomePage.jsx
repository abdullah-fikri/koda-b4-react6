import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet";
import { useNavigate } from "react-router-dom";

export const HomePage = () => {
  const [articles, setArticles] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("/data/article.json")
      .then((res) => res.json())
      .then((data) => setArticles(data))
      .catch((err) => console.error("Fetch gagal:", err));
  }, []);

  if (articles.length === 0)
    return <p className="text-center mt-10">Loading...</p>;

  return (
    <>
      <Helmet>
        <title>Medium.com</title>
      </Helmet>

      <div
        onClick={() =>
          navigate(`/article/${articles[0].author}/${articles[0].slug}`)
        }
        className="flex flex-col md:flex-row justify-between items-start md:items-center px-5 md:px-20 py-5 cursor-pointer gap-5 md:gap-10"
      >
        <img
          className="w-full md:w-1/2 object-cover rounded-lg"
          src={articles[0].image}
          alt={articles[0].title}
        />
        <div className="flex flex-col gap-3 md:gap-5">
          <h1 className="font-semibold text-2xl md:text-4xl">
            {articles[0].title}
          </h1>
          <span className="font-light text-sm md:text-base">
            {articles[0].description}
          </span>
          <div className="flex flex-row items-center gap-2 text-xs md:text-sm text-gray-600">
            <div className="h-4 w-4 rounded-full bg-gray-400"></div>
            <span>
              {articles[0].author} • {articles[0].date} • {articles[0].readTime}
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10 px-5 md:px-20 mt-10">
        {articles.slice(1).map((article) => (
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
    </>
  );
};
