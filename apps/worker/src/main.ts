import { Queue } from "bullmq";
import { getRedisConnection } from "@pulseops/config";
import { CHECK_QUEUE_NAME, PRODUCT_NAME } from "@pulseops/shared";

const queue = new Queue(CHECK_QUEUE_NAME, {
  connection: getRedisConnection()
});

async function bootstrap() {
  await queue.waitUntilReady();

  console.log(`${PRODUCT_NAME} worker connected to Redis`);
  console.log(`Queue ready: ${CHECK_QUEUE_NAME}`);
}

void bootstrap().catch((error) => {
  console.error("Worker failed to start", error);
  process.exit(1);
});

process.on("SIGINT", async () => {
  await queue.close();
  process.exit(0);
});

process.on("SIGTERM", async () => {
  await queue.close();
  process.exit(0);
});

