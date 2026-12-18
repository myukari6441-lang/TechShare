
import { useState } from "react";

// 記事本文を検索するカスタムフック
function useSearch(articles) {
  const [searchTerm, setSearchTerm] = useState("");

  // 検索キーワードに一致する記事を抽出
  const filteredArticles = articles.filter((article) => {
    return article.body
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
  });

  return {
    searchTerm,
    setSearchTerm,
    filteredArticles,
  };
}

export default useSearch;
