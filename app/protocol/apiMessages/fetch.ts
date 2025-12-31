import * as p from "../primitives";
// import * as b from "./bases"
// import { UnknownRequest } from "./unknown"


// Request
export const FetchRequest = p.StructOf({
    topicName: p.CompactString,
    tagBuffer: p.TaggedFieldsSection
});
export type FetchRequest = InstanceType<typeof FetchRequest>;
