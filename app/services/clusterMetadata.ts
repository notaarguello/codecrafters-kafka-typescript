import * as p from "../protocol";
import { loadToBuffer, hexDump } from "./utils";
import { CLUSTER_METADATA_FILE } from "./constants";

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

  public getTopicById(
    topicId: string,
  ): { topicId: string; name: string } | undefined {
    return this._topicsById.get(topicId);
  }

  public getPartitions(topicId: string | undefined): p.PartitionRecord[] {
    if (topicId === undefined) {
      return [];
    }
    return this._partitions.get(topicId) || [];
  }

  public validatePartition(topicId: string, partitionId: number) {
    return this.getPartitions(topicId).some(
      (partition) => partition.value.partitionId.value == partitionId,
    );
  }
  public get topics(): Map<string, { topicId: string; name: string }> {
    return this._topics;
  }

  public get partitions(): Map<string, p.PartitionRecord[]> {
    return this._partitions;
  }
}

// Singleton instance
const buffer = loadToBuffer(CLUSTER_METADATA_FILE);

// Debug: dump the raw buffer
hexDump(buffer, `CLUSTER_METADATA_FILE: ${CLUSTER_METADATA_FILE}`);

export const CLUSTER_METADATA = new ClusterMetadata(buffer);
