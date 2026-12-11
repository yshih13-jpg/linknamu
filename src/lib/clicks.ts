import type { Collection } from "mongodb";
import { getDb } from "@/lib/mongodb";

// clicks 컬렉션 문서 하나 = 링크 하나의 누적 클릭 수
type ClickDoc = {
  username: string;
  linkId: string;
  count: number;
  lastClickedAt: Date;
};

let indexReady: Promise<string> | undefined;

async function clicksCollection(): Promise<Collection<ClickDoc>> {
  const col = (await getDb()).collection<ClickDoc>("clicks");
  // (username, linkId) 조합이 하나만 존재하도록 보장합니다. 프로세스당 한 번만 실행됩니다.
  indexReady ??= col
    .createIndex({ username: 1, linkId: 1 }, { unique: true })
    .catch((err) => {
      indexReady = undefined;
      throw err;
    });
  await indexReady;
  return col;
}

/** 링크 클릭 수를 1 올립니다. 문서가 없으면 새로 만듭니다. */
export async function recordClick(username: string, linkId: string): Promise<void> {
  const col = await clicksCollection();
  await col.updateOne(
    { username, linkId },
    { $inc: { count: 1 }, $set: { lastClickedAt: new Date() } },
    { upsert: true },
  );
}

/** 사용자의 링크별 클릭 수: { github: 3, blog: 1 } */
export async function getClickCounts(username: string): Promise<Record<string, number>> {
  const col = await clicksCollection();
  const docs = await col
    .find({ username }, { projection: { _id: 0, linkId: 1, count: 1 } })
    .toArray();
  return Object.fromEntries(docs.map((d) => [d.linkId, d.count]));
}
