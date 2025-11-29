import axios from "axios";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import NewsCard from "../components/NewsCard";

export default function Home({ articles }) {
  return (
    <div>
      
      <main className="max-w-6xl mx-auto p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
        {articles.length > 0 ? (
          articles.map((article, index) => <NewsCard key={index} article={article} />)
        ) : (
          <p className="text-center col-span-full text-gray-500">No news available at the moment.</p>
        )}
      </main>
      
    </div>
  );
}

// ✅ Full working getServerSideProps
export async function getServerSideProps(context) {
  const category = context.query.category || "general";

  try {
    const res = await axios.get(
      `https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=${process.env.NEWS_API_KEY}`
    );

    const articles = res.data.articles.length ? res.data.articles : [];

    return { props: { articles } };
  } catch (error) {
    console.error("NewsAPI fetch error:", error.message);
    return { props: { articles: [] } };
  }
}
