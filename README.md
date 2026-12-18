# TechShare

## 1. アプリケーション概要

TechShareは、技術的な知識や学習内容を記事として投稿・共有できるWebアプリケーションです。
ユーザーは記事の投稿・閲覧・編集・削除を行うことができ、Markdown形式での記述やリアルタイムプレビューにも対応しています。

## 2. 使用技術

### フロントエンド
- React
- Vite
- React Router
- react-markdown
- Context API

### バックエンド
- json-server
- JSON

### 開発・公開環境
- Git / GitHub
- Vercel（フロントエンド）
- Render（バックエンドAPI）

## 3. 実装機能

| 機能 | 内容 |
|---|---|
| 記事一覧 | 投稿された記事の一覧表示 |
| 記事詳細 | 記事本文のMarkdown整形表示 |
| 記事投稿 | タイトル・本文の新規投稿 |
| 記事編集 | 投稿済み記事の編集 |
| 記事削除 | 投稿済み記事の削除 |
| ログイン | 登録済みユーザーによるログイン |
| ログアウト | ログイン状態の解除 |
| アクセス制御 | ログイン必須画面へのアクセス制御 |
| 投稿者制御 | 投稿者本人の記事に対する編集・削除操作の表示 |
| Markdownプレビュー | 入力内容のリアルタイムプレビュー |
| 記事検索 | 本文を対象としたリアルタイム検索 |

## 4. ディレクトリ構成

```text
TechShare/
├── backend/
│   ├── db.json
│   ├── package.json
│   └── package-lock.json
├── docs/
│   └── requirements.md
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── contexts/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── api.js
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## 5. 環境構築

### 必要な環境
- Node.js
- npm

### 1. リポジトリをクローン

```bash
git clone https://github.com/myukari6441-lang/TechShare.git
cd TechShare
```

### 2. バックエンドの起動

```bash
cd backend
npm install
npm run dev
```

バックエンドAPIは以下のURLで起動します。

```text
http://localhost:3000
```

### 3. フロントエンドの起動

別のターミナルを開き、プロジェクトのfrontendフォルダで以下を実行します。

```bash
cd frontend
npm install
```

frontend直下に `.env.local` を作成し、以下を設定します。

```env
VITE_API_URL=http://localhost:3000
```

続けて起動します。

```bash
npm run dev
```

#### デプロイURL

- フロントエンド（Vercel）：
  https://techshare-sage.vercel.app/

- バックエンドAPI（Render）：
  https://techshare-api-stj3.onrender.com


## 6. APIエンドポイント

| HTTPメソッド | エンドポイント | 内容 |
|---|---|---|
| GET | /articles | 記事一覧取得 |
| GET | /articles/:id | 記事詳細取得 |
| POST | /articles | 記事投稿 |
| PATCH | /articles/:id | 記事更新 |
| DELETE | /articles/:id | 記事削除 |
| GET | /users | ユーザー一覧取得 |

## 7. 公開URL

- GitHub：https://github.com/myukari6441-lang/TechShare
- フロントエンド：https://（Vercel公開後に記載）
- バックエンドAPI：https://（Render公開後に記載）

## 8. 注意事項

本アプリケーションは学習・課題制作を目的としています。
認証機能は簡易的な疑似認証であり、実運用を想定したセキュリティ対策は実装していません。
実際のサービスとして運用する場合は、サーバー側での認証・認可やパスワードのハッシュ化などが必要です。