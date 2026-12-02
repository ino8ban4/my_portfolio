// API の接続先。環境変数 API_URL から読む(未設定時は Docker Compose 用の既定値)
export const API_URL = process.env.API_URL ?? "http://api:3000";
