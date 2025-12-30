import * as p from "../primitives";
import { RecordValue } from "./bases";


interface UnknownRecordValueMap extends p.PrimitiveMap {
    data: p.RawRemainder;
}

export class UnknownRecordValue extends RecordValue<UnknownRecordValueMap> {
    constructor(input: Buffer | p.StructInput<UnknownRecordValueMap>) {
        super(input, {data: p.RawRemainder});
    }
}

// Register as fallback for unknown type codes
RecordValue.setUnknownType(UnknownRecordValue);
