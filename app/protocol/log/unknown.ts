import * as p from "../primitives";
import { RecordValue } from "./bases";

export class UnknownRecordValue extends RecordValue<{}> {
    constructor(input: Buffer | p.StructInput<{}>) {
        super(input, {});
    }
}
