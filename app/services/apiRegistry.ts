import * as pt from "../protocol"


export const apiVersionsKey = new pt.ApiKey({
    apiKey: 18,
    minVersion: 0,
    maxVersion: 4,
    tagBuffer: []
  }
)

export const DescribeTopicPartitionsKey = new pt.ApiKey({
    apiKey: 75,
    minVersion: 0,
    maxVersion: 0,
    tagBuffer: []
  }
)

export const supportedApis = new pt.ApiKeys(
    [apiVersionsKey, DescribeTopicPartitionsKey]
)