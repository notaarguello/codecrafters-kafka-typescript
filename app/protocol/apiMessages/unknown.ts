import * as p from "../primitives";
import * as b from "./bases"

// Request
interface UnknownRequestMap extends p.PrimitiveMap {}
const unknownRequestSchema = {}

export class UnknownRequest extends b.RequestBody<UnknownRequestMap> {
    constructor(input: Buffer | p.StructInput<UnknownRequestMap>) {
        super({}, unknownRequestSchema)
    }
}