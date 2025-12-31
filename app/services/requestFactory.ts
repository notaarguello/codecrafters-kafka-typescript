import * as pt from "../protocol"
import { supportedApis } from "./apiRegistry";


export class RequestFactory {
    
    // The return type is RequestV2<RequestBody> (The Union)
    static fromBuffer(buffer: Buffer): pt.RequestV2<pt.RequestBody<any>> { 
        
        const fullMessageBuffer = buffer.subarray(4);
        
        const header = new pt.RequestHeaderV2(fullMessageBuffer);
        const apiKey = header.value.requestApiKey.value;
        const apiVersion = header.value.requestApiVersion.value;
        const headerSize = header.byteLength;
        const bodyBuffer = fullMessageBuffer.subarray(headerSize);

        // Select Constructor based on Key
        let BodyCtor: pt.RequestBodyConstructor<any>;

        switch (supportedApis.isSupportedKey(apiKey, apiVersion) ?apiKey :undefined) {
            case 1:
                BodyCtor = pt.UnknownRequest; 
                break;           
            case 18: 
                BodyCtor = pt.ApiVersionsRequestV4; 
                break;
            case 75: 
                BodyCtor = pt.DescribeTopicPartitionsRequestV0; 
                break;
            default:
                BodyCtor = pt.UnknownRequest
        }

        const body = new BodyCtor(bodyBuffer);

        // We pass the Specific Constructor (BodyCtor) to satisfy the Generic requirement
        return new pt.RequestV2({
            header: header,
            body: body
        }, BodyCtor);
    }
}