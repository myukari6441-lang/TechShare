
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import { useAuth } from "../contexts/useAuth";
import "./ArticleForm.css";
import API_BASE_URL from "../api";

function CreateArticle() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const { user } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim() || !body.trim()) {
      setError("タイトルと本文を入力してください。");
      return;
    }

    const now = new Date().toISOString();

    const newArticle = {
      title: title,
      body: body,
      userId: user.id,
      author: user.name,
      createdAt: now,
      updatedAt: now,
    };

    try {
      const response = await fetch(`${API_BASE_URL}/articles`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newArticle),
      });

      if (!response.ok) {
        throw new Error("記事の投稿に失敗しました。");
      }

      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="article-form-page">
      <h2>記事を投稿する</h2>

      <form onSubmit={handleSubmit}>
        <div className="title-field">
          <label htmlFor="article-title">タイトル</label>
          <input
            id="article-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="記事タイトルを入力してください"
          />
        </div>

        <div className="editor-preview">
          <section className="editor-panel">
            <h3>本文（Markdown形式）</h3>
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="記事本文を入力してください"
            />
          </section>

          <section className="preview-panel">
            <h3>プレビュー</h3>

            <div className="preview-content">
              <h2>{title || "記事タイトル"}</h2>

              {body ? (
                <ReactMarkdown>{body}</ReactMarkdown>
              ) : (
                <p className="preview-placeholder">
                  本文を入力すると、ここにプレビューが表示されます。
                </p>
              )}
            </div>
          </section>
        </div>

        {error && <p className="form-error">{error}</p>}

        <div className="form-actions">
          <button type="submit" className="submit-button">
            記事を投稿する
          </button>
        </div>
      </form>
    </div>
  );
}

export default CreateArticle;
