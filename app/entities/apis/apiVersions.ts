import * as p from "../primitives";


// Request


interface ApiVersionsRequestMap extends p.PrimitiveMap {}
const apiVersionsRequestSchema = {}

// Just a dumb stub for now
export class ApiVersionsRequestV4 extends p.PrimitiveStruct<ApiVersionsRequestMap> {
    constructor(input: Buffer | p.StructInput<ApiVersionsRequestMap>) {
        super({}, apiVersionsRequestSchema)
    }
}

// Response
interface ApiKeyMap extends p.PrimitiveMap {
    apiKey: p.UInt16B;
    minVersion: p.UInt16B;
    maxVersion: p.UInt16B;
    tagBuffer: p.TaggedFieldsSection;
};

const apiKeySchema = {
    apiKey: p.UInt16B,
    minVersion: p.UInt16B,
    maxVersion: p.UInt16B,
    tagBuffer: p.TaggedFieldsSection
}

export class ApiKey extends p.PrimitiveStruct<ApiKeyMap> {
    constructor (input: Buffer |  p.StructInput<ApiKeyMap>) {
        super(input, apiKeySchema)
    }
}


export class ApiKeys extends p.CompactArray<ApiKey> {
    constructor(input: Buffer | p.ArrayInput<ApiKey>) {
        super(input, ApiKey)
    }

    public isValidKey(key: number, version: number): boolean {
        return this.value.some(
            (keyStruct) => { return (
                keyStruct.value.apiKey.value === key &&
                keyStruct.value.minVersion.value <= version &&
                keyStruct.value.maxVersion.value >= version
        )}
        )
    }
}


interface ApiVersionsResponseV4Map extends p.PrimitiveMap {
    errorCode: p.UInt16B;
    apiKeys: ApiKeys;
    throttleTimeMs: p.UInt32B;
    tagBuffer: p.TaggedFieldsSection;
};

const apiVersionsResponseV4Schema = {
    errorCode: p.UInt16B,
    apiKeys: ApiKeys,
    throttleTimeMs: p.UInt32B,
    tagBuffer: p.TaggedFieldsSection
}


export class ApiVersionsResponseV4 extends p.PrimitiveStruct<ApiVersionsResponseV4Map> {
    constructor (input: Buffer |  p.StructInput<ApiVersionsResponseV4Map>) {
        super(input, apiVersionsResponseV4Schema)
    }
}