import * as p from "../primitives";
// import * as b from "./bases"
// import { UnknownRequest } from "./unknown"

// Request
export const FetchRequestV16 = p.StructOf({
  topicName: p.CompactString,
  tagBuffer: p.TaggedFieldsSection,
});
export type FetchRequestV16 = InstanceType<typeof FetchRequestV16>;

// Response

export const FetchResponseV16 = p.StructOf({
  throttleTimeMs: p.UInt32B,
  errorCode: p.UInt16B,
  sessionId: p.UInt32B,
  topics: p.ArrayOf(p.RawRemainder),
  tagBuffer: p.TaggedFieldsSection,
});
export type FetchResponseV16 = InstanceType<typeof FetchResponseV16>;
