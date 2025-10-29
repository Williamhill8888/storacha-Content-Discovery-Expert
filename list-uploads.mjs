// list-uploads.mjs
import { create } from '@storacha/client';

const main = async () => {
  const client = await create();
  await client.login('rainmovtime@gmail.com');

  // 设定当前 Space（用已有一个 DID；或先 client.spaces() 再挑选）
  const spaces = await client.spaces();
  await client.setCurrentSpace(spaces[0].did());

  // --- 关键：使用 capability.upload.list() ---
  // 这个接口通常是分页的，这里给一个通用的分页遍历写法：
  let cursor = undefined;
  let page = 1;

  while (true) {
    const res = await client.capability.upload.list({ cursor, size: 50 }).catch(() => null);

    // 某些版本可能返回 { results, cursor }；也可能是 { uploads, cursor }
    const results = res?.results ?? res?.uploads ?? [];
    console.log(`\nPage ${page} — count: ${results.length}`);
    for (const u of results) {
      // 常见字段：root (CID)，carCid / shards，name/bytes/created 等（以SDK返回为准）
      console.log({
        root: u?.root || u?.cid || u?.asset?.cid,
        car: u?.car || u?.carCid || u?.shards?.[0],
        name: u?.name,
        bytes: u?.bytes ?? u?.size,
        created: u?.created ?? u?.insertedAt,
      });
    }

    if (!res?.cursor) break;        // 没有下一页就结束
    cursor = res.cursor;
    page += 1;
  }
};

main().catch((e) => {
  console.error('list error:', e);
  process.exit(1);
});
