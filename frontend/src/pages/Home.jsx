
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import useSearch from "../hooks/useSearch";
import "./Home.css";
import API_BASE_URL from "../api";

function Home() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const {
    searchTerm,
    setSearchTerm,
    filteredArticles,
  } = useSearch(articles);

  // APIから記事データを取得
  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/articles`);

        if (!response.ok) {
          throw new Error("記事データの取得に失敗しました");
        }

        const data = await response.json();
        setArticles(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchArticles();
  }, []);

  if (loading) return <p>記事を読み込んでいます...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="home-page">
      <div className="page-heading">
        <h2>記事一覧</h2>
        <p>技術の知識や学びを共有しましょう。</p>
      </div>

      <div className="search-area">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="記事本文を検索..."
          className="search-input"
        />
      </div>

      <div className="article-list">
        {filteredArticles.length === 0 ? (
          <p className="empty-message">
            {searchTerm
              ? "該当する記事がありません。"
              : "まだ記事がありません。"}
          </p>
        ) : (

        filteredArticles.map((article) => {
          // 改行や連続する空白を半角スペース1つに統一
          const excerpt = article.body.replace(/\s+/g, " ").trim();

          return (
            <Link
              to={`/articles/${article.id}`}
              className="article-card-link"
              key={article.id}
            >
              <article className="article-card">
                <h3 className="article-card-title">
                  {article.title}
                </h3>

                <p className="article-meta">
                  {article.author}
                  <span>・</span>
                  {new Date(article.createdAt).toLocaleDateString("ja-JP")}
                </p>

                <p className="article-excerpt">
                  {excerpt.slice(0, 150)}
                  {excerpt.length > 150 ? "..." : ""}
                </p>
              </article>
            </Link>
          );
        })
        )}
      </div>
    </div>
  );
}

export default Home;
