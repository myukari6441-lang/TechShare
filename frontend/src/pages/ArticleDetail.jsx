
import ReactMarkdown from "react-markdown";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../contexts/useAuth";
import "./ArticleDetail.css";
import API_BASE_URL from "../api";

function ArticleDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchArticle = async () => {
      try {
        const response = await fetch(
          `${API_BASE_URL}/articles/${id}`
        );

        if (!response.ok) {
          throw new Error("記事の取得に失敗しました");
        }

        const data = await response.json();
        setArticle(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchArticle();
  }, [id]);

  // 記事削除処理
  const handleDelete = async () => {
    const confirmed = window.confirm(
      "この記事を削除してもよろしいですか？"
    );

    if (!confirmed) return;

    try {
      const response = await fetch(
        `http://localhost:3000/articles/${id}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        throw new Error("記事の削除に失敗しました");
      }

      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) {
    return <p>記事を読み込んでいます...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  if (!article) {
    return <p>記事が見つかりませんでした。</p>;
  }

  const isOwner = user && article.userId === user.id;

  return (
    <div className="detail-page">
      <Link to="/" className="back-link">
        ← 記事一覧に戻る
      </Link>

      <article className="detail-card">
        <div className="detail-header">
          <h1 className="detail-title">{article.title}</h1>

          <div className="detail-meta">
            <span>{article.author}</span>
            <span>
              投稿日：
              {new Date(article.createdAt).toLocaleDateString("ja-JP")}
            </span>
            {article.updatedAt !== article.createdAt && (
              <span>
                更新日：
                {new Date(article.updatedAt).toLocaleDateString("ja-JP")}
              </span>
            )}
          </div>

          {isOwner && (
            <div className="detail-actions">
              <Link
                to={`/edit/${article.id}`}
                className="edit-button"
              >
                編集する
              </Link>

              <button
                className="delete-button"
                onClick={handleDelete}
              >
                削除する
              </button>
            </div>
          )}
        </div>

        <div className="detail-divider"></div>

        <div className="markdown-body">
          <ReactMarkdown>{article.body}</ReactMarkdown>
        </div>
      </article>
    </div>
  );
}

export default ArticleDetail;
