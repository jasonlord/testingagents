import { Client } from "basic-ftp";
import { readdir, stat } from "fs/promises";
import { join } from "path";

// FTP Configuration
const FTP_CONFIG = {
  host: "107.180.12.18",
  user: "puz5xw9p6frc",
  password: process.env.FTP_PASSWORD || "49jeupaV4949!",
  secure: false,
};

const REMOTE_DIR = "/public_html/CDN/jgibbo";

async function deploy() {
  const client = new Client();

  try {
    console.log("Connecting to FTP server...");
    await client.access(FTP_CONFIG);
    console.log("Connected successfully!");

    // Ensure remote directory exists
    await client.ensureDir(REMOTE_DIR);

    const items = await readdir("./dist");

    for (const item of items) {
      const localPath = join("./dist", item);
      const stats = await stat(localPath);

      if (stats.isFile()) {
        console.log(`Uploading: ${item}`);
        await client.uploadFrom(localPath, `${REMOTE_DIR}/${item}`);
      }
    }

    console.log("\n✅ Deployment completed successfully!");
  } catch (error) {
    console.error("❌ Deployment failed:", error.message);
    process.exit(1);
  } finally {
    client.close();
  }
}

deploy();
