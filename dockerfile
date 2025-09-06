# Node.js 20 を使用
FROM node:20

# 作業ディレクトリを作成
WORKDIR /app

# 依存関係をインストールするため package.json を先にコピー
COPY package*.json ./

# npm install
RUN npm install

# プロジェクト全体をコピー
COPY . .

# 開発サーバー起動
CMD ["npm", "run", "dev", "--", "--host"]
