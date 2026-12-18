
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import { useAuth } from "../contexts/useAuth";
import "./ArticleForm.css";
import API_BASE_URL from "../api";

function EditArticle() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchArticle = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/articles/${id}`);

        if (!response.ok) {
          throw new Error("記事の取得に失敗しました。");
        }

        const article = await response.json();

        if (article.userId !== user?.id) {
          throw new Error("この記事を編集する権限がありません。");
        }

        setTitle(article.title);
        setBody(article.body);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchArticle();
  }, [id, user]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim() || !body.trim()) {
      setError("タイトルと本文を入力してください。");
      return;
    }

    setSaving(true);
    setError("");

    try {
      const response = await fetch(
        `${API_BASE_URL}/articles/${id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            title: title,
            body: body,
            updatedAt: new Date().toISOString(),
          }),
        }
      );

      if (!response.ok) {
        throw new Error("記事の更新に失敗しました。");
      }

      navigate(`/articles/${id}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <p>記事を読み込んでいます...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div className="article-form-page">
      <h2>記事を編集する</h2>

      <form onSubmit={handleSubmit}>
        <div className="title-field">
          <label htmlFor="article-title">タイトル</label>
          <input
            id="article-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div className="editor-preview">
          <section className="editor-panel">
            <h3>本文（Markdown形式）</h3>
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
            />
          </section>

          <section className="preview-panel">
            <h3>プレビュー</h3>

            <div className="preview-content">
              <h2>{title || "記事タイトル"}</h2>
              <ReactMarkdown>{body}</ReactMarkdown>
            </div>
          </section>
        </div>

        {error && <p className="form-error">{error}</p>}

        <div className="form-actions">
          <button
            type="submit"
            className="submit-button"
            disabled={saving}
          >
            {saving ? "保存中..." : "変更を保存する"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditArticle;
