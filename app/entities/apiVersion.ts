import * as p from "./primitives";
import { TaggedFieldsSection } from "./taggedFieldsSection";


interface ApiKeyMap extends p.PrimitiveMap {
    apiKey: p.UInt16B;
    minVersion: p.UInt16B;
    maxVersion: p.UInt16B;
    tagBuffer: TaggedFieldsSection;
};


class ApiKey extends p.PrimitiveStruct<ApiKeyMap> {
    protected get schema(): p.StructSchema<ApiKeyMap> {
        return {
            apiKey: p.UInt16B,
            minVersion: p.UInt16B,
            maxVersion: p.UInt16B,
            tagBuffer: TaggedFieldsSection
        }
    }
}


export class ApiKeys extends p.CompactArray<ApiKey> {
    constructor(input: ApiKey[]| Buffer) {
        super(ApiKey, input)
    }
}


interface ApiVersionsResponseV4Map extends p.PrimitiveMap {
    errorCode: p.UInt16B;
    apiKeys: ApiKeys;
    throttleTimeMs: p.UInt32B;
    tagBuffer: TaggedFieldsSection;
};


export class ApiVersionsResponseV4 extends p.PrimitiveStruct<ApiVersionsResponseV4Map> {
    protected get schema(): p.StructSchema<ApiVersionsResponseV4Map> {
        return {
            errorCode: p.UInt16B,
            apiKeys: ApiKeys,
            throttleTimeMs: p.UInt32B,
            tagBuffer: TaggedFieldsSection
        }
    }
}