import { create as createClient } from "@storacha/client";
import { filesFromPaths } from "files-from-path";

const main = async () => {
  // 1) 初始化客户端
  const client = await createClient();

  // 2) 登录（按官网要求使用你的邮箱）
  //    初次登录通常会发 Magic Link / 验证码到你的邮箱
  await client.login("rainmovtime@gmail.com");

  // 3) 读取要上传的文件（这里演示单文件；任务要求可用目录上传）
  const files = await filesFromPaths(["./hello.txt"]);

  // 4) 使用 uploadDirectory() 上传（就算是单文件也可以打包成目录）
  const cid = await client.uploadDirectory(files);

  // 5) 输出 CID 与网关 URL（任选常见网关）
  console.log("CID:", cid.toString ? cid.toString() : cid);
  console.log("Gateway:", `https://dweb.link/ipfs/${cid}`);
};

main().catch((err) => {
  console.error("❌ Error:", err);
  process.exit(1);
});
