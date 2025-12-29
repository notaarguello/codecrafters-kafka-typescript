import * as p from "../primitives";
import * as b from "./bases"
import { UnknownRequest } from "./unknown"


// Just a dumb stub for now
export class ApiVersionsRequestV4 extends UnknownRequest {};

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

    public isSupportedKey(key: number, version: number): boolean {
        return (
            this.value.apiKey.value === key &&
            this.value.minVersion.value <= version &&
            this.value.maxVersion.value >= version
        )
    }
}


export class ApiKeys extends p.CompactArray<ApiKey> {
    constructor(input: Buffer | p.ArrayInput<ApiKey>) {
        super(input, ApiKey)
    }

    public isSupportedKey(key: number, version: number): boolean {
        return this.value.some(keyStruct => keyStruct.isSupportedKey(key, version))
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


export class ApiVersionsResponseV4 extends b.ResponseBody<ApiVersionsResponseV4Map> {
    constructor (input: Buffer |  p.StructInput<ApiVersionsResponseV4Map>) {
        super(input, apiVersionsResponseV4Schema)
    }
}

export const apiVersionsKey = new ApiKey({
    apiKey: 18,
    minVersion: 0,
    maxVersion: 4,
    tagBuffer: []
  }
)