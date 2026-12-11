import { MongoClient, type Db } from "mongodb";

// 개발 중 핫 리로드 때마다 새 연결이 생기지 않도록 전역에 한 번만 만들어 재사용합니다.
// (서버리스 환경에서도 같은 인스턴스 안에서는 연결을 재사용합니다.)
const globalForMongo = globalThis as unknown as {
  _linknamuMongo?: Promise<MongoClient>;
};

export function isMongoConfigured(): boolean {
  return Boolean(process.env.MONGODB_URI);
}

export async function getDb(): Promise<Db> {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI 환경 변수가 없습니다. .env.local 을 확인하세요.");
  }

  if (!globalForMongo._linknamuMongo) {
    globalForMongo._linknamuMongo = new MongoClient(uri).connect().catch((err) => {
      // 연결에 실패하면 다음 요청에서 다시 시도할 수 있게 캐시를 비웁니다.
      globalForMongo._linknamuMongo = undefined;
      throw err;
    });
  }

  const client = await globalForMongo._linknamuMongo;
  return client.db(process.env.MONGODB_DB || "linknamu");
}
