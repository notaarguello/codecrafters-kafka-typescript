import * as p from "../primitives";

export const TopicRecord = p.StructOf({
    name: p.CompactString,
    topicId: p.UUID,
    tagBuffer: p.TaggedFieldsSection
});
export type TopicRecord = InstanceType<typeof TopicRecord>;

export const PartitionRecord = p.StructOf({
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
});
export type PartitionRecord = InstanceType<typeof PartitionRecord>;
