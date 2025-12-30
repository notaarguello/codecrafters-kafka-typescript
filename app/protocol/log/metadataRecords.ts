import * as p from "../primitives";
import { RecordValue } from "./bases";

interface TopicRecordMap extends p.PrimitiveMap {
    name: p.CompactString;
    topicId: p.UUID;
    tagBuffer: p.TaggedFieldsSection;
}

const topicRecordSchema = {
    name: p.CompactString,
    topicId: p.UUID,
    tagBuffer: p.TaggedFieldsSection
};

export class TopicRecord extends RecordValue<TopicRecordMap> {
    constructor(input: Buffer | p.StructInput<TopicRecordMap>) {
        super(input, topicRecordSchema);
    }
}

interface PartitionRecordMap extends p.PrimitiveMap {
    partitionId: p.Int32B;
    topicId: p.UUID;
    replicas: p.CompactArray<p.Int32B>;
    isr: p.CompactArray<p.Int32B>;
    removingReplicas: p.CompactArray<p.Int32B>;
    addingReplicas: p.CompactArray<p.Int32B>;
    leader: p.Int32B;
    leaderRecoveryState: p.Int8B;
    leaderEpoch: p.Int32B;
    partitionEpoch: p.Int32B;
    tagBuffer: p.TaggedFieldsSection;
}

const partitionRecordSchema = {
    partitionId: p.Int32B,
    topicId: p.UUID,
    replicas: p.ArrayOf(p.Int32B),
    isr: p.ArrayOf(p.Int32B),
    removingReplicas: p.ArrayOf(p.Int32B),
    addingReplicas: p.ArrayOf(p.Int32B),
    leader: p.Int32B,
    leaderRecoveryState: p.Int8B,
    leaderEpoch: p.Int32B,
    partitionEpoch: p.Int32B,
    tagBuffer: p.TaggedFieldsSection
};

export class PartitionRecord extends RecordValue<PartitionRecordMap> {
    constructor(input: Buffer | p.StructInput<PartitionRecordMap>) {
        super(input, partitionRecordSchema);
    }
}
