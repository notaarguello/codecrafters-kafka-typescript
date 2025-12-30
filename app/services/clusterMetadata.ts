import * as fs from "fs";
import * as p from "../protocol"

const CLUSTER_METADATA_FILE = '/tmp/kraft-combined-logs/__cluster_metadata-0/00000000000000000000.log'

export class ClusterMetadata {
    private readonly batches: p.RecordBatchArray;
    private readonly _topics: Map<string, { topicId: string; name: string }>;
    private readonly _partitions: Map<string, p.PartitionRecord[]>;

    constructor(buffer: Buffer) {
        this.batches = new p.RecordBatchArray(buffer);
        this._topics = new Map();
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

// Singleton instance
const buffer = fs.existsSync(CLUSTER_METADATA_FILE)
    ? fs.readFileSync(CLUSTER_METADATA_FILE)
    : Buffer.alloc(0);

export const CLUSTER_METADATA = new ClusterMetadata(buffer);
