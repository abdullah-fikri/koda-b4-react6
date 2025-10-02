import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Markdown from "react-markdown";

export const Article = () => {
  const { author, slug } = useParams();
  const [article, setArticle] = useState({});

  useEffect(() => {
    fetch("/data/article.json")
      .then((res) => res.json())
      .then((data) => {
        const found = data.find(
          (item) => item.author === author && item.slug === slug
        );
        setArticle(found);
      })
      .catch((err) => console.error("Fetch gagal:", err));
  }, [author, slug]);

  if (!article) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="max-w-4xl mx-auto px-5 md:px-10 py-10">
      <h1 className="text-2xl md:text-4xl font-bold mb-4">{article.title}</h1>
      <p className="text-gray-500 text-sm md:text-base mb-4">
        {article.author} • {article.date} • {article.readTime}
      </p>
      <img
        src={article.image}
        alt={article.title}
        className="mb-6 w-full rounded-lg object-cover"
      />
      <p className="text-base md:text-lg whitespace-pre-line">
        {article.textContent}
      </p>

      <Markdown
        components={{
          p: ({ ...props }) => (
            <p
              className="mb-4 text-gray-800 leading-relaxed text-lg"
              {...props}
            />
          ),
        }}
      >
        {article.textContent}
      </Markdown>
    </div>
  );
};
