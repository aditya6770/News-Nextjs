import Link from "next/link";

export default function NewsCard({ article }) {
  return (
    <div className="border rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition duration-300">
      {/* Responsive image using <img> */}
      {article.urlToImage && (
        <img
          src={article.urlToImage}
          alt={article.title}
          className="w-full h-48 object-cover rounded-md"
        />
      )}
      <div className="p-4">
        <h2 className="text-lg font-bold mb-2">{article.title}</h2>
        <p className="text-sm text-gray-700">{article.description}</p>
        <Link
          href={`/articles/${encodeURIComponent(article.title)}`}
          className="text-blue-500 mt-2 inline-block"
        >
          Read More
        </Link>
      </div>
    </div>
  );
}
