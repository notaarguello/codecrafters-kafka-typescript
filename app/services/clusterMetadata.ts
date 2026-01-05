import * as fs from "fs";
import * as p from "../protocol";

const CLUSTER_METADATA_FILE =
  "/tmp/kraft-combined-logs/__cluster_metadata-0/00000000000000000000.log";

export class ClusterMetadata {
  private readonly batches: p.RecordBatchArray;
  private readonly _topics: Map<string, { topicId: string; name: string }>;
  private readonly _topicsById: Map<string, { topicId: string; name: string }>;
  private readonly _partitions: Map<string, p.PartitionRecord[]>;

  constructor(buffer: Buffer) {
    this.batches = new p.RecordBatchArray(buffer);
    this._topics = new Map();
    this._topicsById = new Map();
    this._partitions = new Map();
    this.parse();
  }

  private parse(): void {
    for (const batch of this.batches.value) {
      for (const record of batch.value.records.value) {
        const recordBody = record.value.recordValue.value.body;

        if (recordBody instanceof p.TopicRecord) {
          const name = recordBody.value.name.value;
          const topicId = recordBody.value.topicId.value;
          if (topicId) {
            this._topics.set(name, { topicId, name });
            this._topicsById.set(topicId, { topicId, name });
          }
        } else if (recordBody instanceof p.PartitionRecord) {
          const topicId = recordBody.value.topicId.value;
          if (topicId) {
            if (!this._partitions.has(topicId)) {
              this._partitions.set(topicId, []);
            }
            this._partitions.get(topicId)!.push(recordBody);
          }
        }
      }
    }
  }

  public getTopic(name: string): { topicId: string; name: string } | undefined {
    return this._topics.get(name);
  }

  public getTopicById(topicId: string): { topicId: string; name: string } | undefined {
    return this._topicsById.get(topicId);
  }
  
  public getPartitions(topicId: string): p.PartitionRecord[] {
    return this._partitions.get(topicId) || [];
  }

  public get topics(): Map<string, { topicId: string; name: string }> {
    return this._topics;
  }

  public get partitions(): Map<string, p.PartitionRecord[]> {
    return this._partitions;
  }
}

// Hex dump helper
function hexDump(buffer: Buffer, label: string = "Buffer"): void {
  console.log(`\n=== ${label} (${buffer.length} bytes) ===`);
  for (let i = 0; i < buffer.length; i += 16) {
    const slice = buffer.subarray(i, Math.min(i + 16, buffer.length));
    const hex = Array.from(slice)
      .map((b) => b.toString(16).padStart(2, "0"))
      .join(" ");
    const ascii = Array.from(slice)
      .map((b) => (b >= 32 && b < 127 ? String.fromCharCode(b) : "."))
      .join("");
    console.log(
      `${i.toString(16).padStart(4, "0")} | ${hex.padEnd(48)} | ${ascii}`,
    );
  }
  console.log("");
}

// Singleton instance
const buffer = fs.existsSync(CLUSTER_METADATA_FILE)
  ? fs.readFileSync(CLUSTER_METADATA_FILE)
  : Buffer.alloc(0);

// Debug: dump the raw buffer
hexDump(buffer, `CLUSTER_METADATA_FILE: ${CLUSTER_METADATA_FILE}`);

export const CLUSTER_METADATA = new ClusterMetadata(buffer);
