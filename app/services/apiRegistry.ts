import * as pt from "../protocol";

export const fetchKey = new pt.ApiKey({
  apiKey: 1,
  minVersion: 0,
  maxVersion: 18,
  tagBuffer: [],
});

export const apiVersionsKey = new pt.ApiKey({
  apiKey: 18,
  minVersion: 0,
  maxVersion: 4,
  tagBuffer: [],
});

export const describeTopicPartitionsKey = new pt.ApiKey({
  apiKey: 75,
  minVersion: 0,
  maxVersion: 0,
  tagBuffer: [],
});

export const produceKey = new pt.ApiKey({
  apiKey: 0,
  minVersion: 0,
  maxVersion: 11,
  tagBuffer: [],
});

export const supportedApis = new pt.ApiKeys([
  produceKey,
  apiVersionsKey,
  describeTopicPartitionsKey,
  fetchKey,
]);
