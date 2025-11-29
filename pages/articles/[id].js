import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function ArticlePage({ article }) {
  if (!article) return <div>Loading...</div>;

  return (
    <div>
      
      <main className="max-w-4xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-4">{article.title}</h1>
        <p className="text-gray-500 mb-4">{article.publishedAt}</p>

        {/* Responsive image using <img> */}
        {article.urlToImage && (
          <img
            src={article.urlToImage}
            alt={article.title}
            className="w-full h-auto max-h-96 object-cover rounded-md mb-4"
          />
        )}

        <p>{article.content || article.description}</p>
        <a
          href={article.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-500 mt-4 inline-block"
        >
          Read Full Article
        </a>
      </main>
      
    </div>
  );
}

// Fetch the article from NewsAPI
export async function getServerSideProps(context) {
  const title = decodeURIComponent(context.params.id);
  try {
    const res = await fetch(
      `https://newsapi.org/v2/everything?q=${title}&apiKey=${process.env.NEWS_API_KEY}`
    );
    const data = await res.json();

    return {
      props: {
        article: data.articles[0] || null,
      },
    };
  } catch (error) {
    console.error("NewsAPI fetch error:", error.message);
    return {
      props: { article: null },
    };
  }
}
