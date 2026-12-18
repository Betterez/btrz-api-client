const {axiosMock, expectRequest} = require("../../test-helpers.js");
const api = require("../../../src/client.js").createApiClient({baseURL: "http://test.com"});
const assert = require("node:assert/strict");

describe("accounts/vehicle-tracking-settings", () => {
  const token = "I owe you a token";
  const jwtToken = "I owe you a JWT token";
  const provider = "bykom";

  afterEach(() => {
    axiosMock.reset();
  });

  it("should GET the settings of a provider", async () => {
    axiosMock.onGet(`/vehicle-tracking-settings/${provider}`)
      .reply(expectRequest({statusCode: 200, token, jwtToken, requireJwtTokenOnGet: true}));
    const httpResponse = await api.accounts.vehicleTrackingSettings.get({token, jwtToken, provider});
    assert.deepStrictEqual(httpResponse.status, 200);
  });

  it("should PUT the settings of a provider with the data as the body", async () => {
    const data = {enabled: true, baseUrl: "https://tracking.example.com/api", clientId: "demo", clientSecret: "s3cret"};
    axiosMock.onPut(`/vehicle-tracking-settings/${provider}`)
      .reply(expectRequest({statusCode: 200, token, jwtToken, body: data}));
    const httpResponse = await api.accounts.vehicleTrackingSettings.update({token, jwtToken, provider, data});
    assert.deepStrictEqual(httpResponse.status, 200);
  });

  it("should GET the credentials of a provider with the query", async () => {
    const query = {providerId: "6261875eaad6f32745351fe2"};
    axiosMock.onGet(`/vehicle-tracking-settings/${provider}/credentials`)
      .reply(expectRequest({statusCode: 200, token, jwtToken, requireJwtTokenOnGet: true, query}));
    const httpResponse = await api.accounts.vehicleTrackingSettings.credentials.get({token, jwtToken, provider, query});
    assert.deepStrictEqual(httpResponse.status, 200);
  });

  it("should encode the provider in the URL", async () => {
    axiosMock.onGet("/vehicle-tracking-settings/bykom%2Fcredentials")
      .reply(expectRequest({statusCode: 200, token, jwtToken, requireJwtTokenOnGet: true}));
    axiosMock.onPut("/vehicle-tracking-settings/bykom%2Fx")
      .reply(expectRequest({statusCode: 200, token, jwtToken, body: {}}));
    axiosMock.onGet("/vehicle-tracking-settings/bykom%2Fx/credentials")
      .reply(expectRequest({statusCode: 200, token, jwtToken, requireJwtTokenOnGet: true}));

    const responses = [
      await api.accounts.vehicleTrackingSettings.get({token, jwtToken, provider: "bykom/credentials"}),
      await api.accounts.vehicleTrackingSettings.update({token, jwtToken, provider: "bykom/x", data: {}}),
      await api.accounts.vehicleTrackingSettings.credentials.get({token, jwtToken, provider: "bykom/x"})
    ];
    assert.deepStrictEqual(responses.map((httpResponse) => {
      return httpResponse.status;
    }), [200, 200, 200]);
  });

  it("should GET whether vehicle tracking is enabled with the query", async () => {
    const query = {providerId: "6261875eaad6f32745351fe2"};
    axiosMock.onGet("/vehicle-tracking-settings/enabled")
      .reply(expectRequest({statusCode: 200, token, jwtToken, requireJwtTokenOnGet: true, query}));
    const httpResponse = await api.accounts.vehicleTrackingSettings.enabled.get({token, jwtToken, query});
    assert.deepStrictEqual(httpResponse.status, 200);
  });
});
