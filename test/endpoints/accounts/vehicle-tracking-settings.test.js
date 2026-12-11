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

  it("should GET the settings of a provider", () => {
    axiosMock.onGet(`/vehicle-tracking-settings/${provider}`)
      .reply(expectRequest({statusCode: 200, token, jwtToken, requireJwtTokenOnGet: true}));
    return api.accounts.vehicleTrackingSettings.get({token, jwtToken, provider}).then((httpResponse) => {
      assert.deepStrictEqual(httpResponse.status, 200);
    });
  });

  it("should PUT the settings of a provider with the data as the body", () => {
    const data = {enabled: true, baseUrl: "https://tracking.example.com/api", clientId: "demo", clientSecret: "s3cret"};
    axiosMock.onPut(`/vehicle-tracking-settings/${provider}`)
      .reply(expectRequest({statusCode: 200, token, jwtToken, body: data}));
    return api.accounts.vehicleTrackingSettings.update({token, jwtToken, provider, data}).then((httpResponse) => {
      assert.deepStrictEqual(httpResponse.status, 200);
    });
  });

  it("should GET the credentials of a provider with the query", () => {
    const query = {providerId: "6261875eaad6f32745351fe2"};
    axiosMock.onGet(`/vehicle-tracking-settings/${provider}/credentials`)
      .reply(expectRequest({statusCode: 200, token, jwtToken, requireJwtTokenOnGet: true, query}));
    return api.accounts.vehicleTrackingSettings.credentials.get({
      token, jwtToken, provider, query
    }).then((httpResponse) => {
      assert.deepStrictEqual(httpResponse.status, 200);
    });
  });

  it("should GET whether vehicle tracking is enabled with the query", () => {
    const query = {providerId: "6261875eaad6f32745351fe2"};
    axiosMock.onGet("/vehicle-tracking-settings/enabled")
      .reply(expectRequest({statusCode: 200, token, jwtToken, requireJwtTokenOnGet: true, query}));
    return api.accounts.vehicleTrackingSettings.enabled.get({token, jwtToken, query}).then((httpResponse) => {
      assert.deepStrictEqual(httpResponse.status, 200);
    });
  });
});
