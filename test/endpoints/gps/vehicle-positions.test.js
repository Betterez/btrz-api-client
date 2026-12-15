const assert = require("node:assert/strict");
const {axiosMock, expectRequest} = require("./../../test-helpers.js");
const {createApiClient} = require("./../../../src/client.js");

describe("gps/vehicle-positions", () => {
  const token = "I owe you a token";
  const jwtToken = "I owe you a JWT token";
  const provider = "bykom";
  const vehicleId = "64a1f0c2d5b1e8a7c3f2b101";
  const api = createApiClient({baseURL: "http://test.com", timeout: 4000});

  afterEach(() => {
    axiosMock.reset();
  });

  it("should GET the position of a vehicle with the query", async () => {
    const query = {providerId: "6261875eaad6f32745351fe2"};
    axiosMock.onGet(`/${provider}/vehicles/${vehicleId}/positions`)
      .reply(expectRequest({statusCode: 200, token, jwtToken, requireJwtTokenOnGet: true, query}));

    const httpResponse = await api.gps.vehiclePositions.get({token, jwtToken, provider, vehicleId, query});
    assert.deepStrictEqual(httpResponse.status, 200);
  });

  it("should encode the provider and the vehicle id in the URL", async () => {
    axiosMock.onGet("/bykom%2Fx/vehicles/1%2F2/positions")
      .reply(expectRequest({statusCode: 200, token, jwtToken, requireJwtTokenOnGet: true}));

    const httpResponse = await api.gps.vehiclePositions.get({token, jwtToken, provider: "bykom/x", vehicleId: "1/2"});
    assert.deepStrictEqual(httpResponse.status, 200);
  });

  it("should use the timeout of the call, or the client's when there is none", async () => {
    axiosMock.onGet(`/${provider}/vehicles/${vehicleId}/positions`)
      .reply(expectRequest({statusCode: 200, token, jwtToken, requireJwtTokenOnGet: true}));

    const withTimeout = await api.gps.vehiclePositions.get({token, jwtToken, provider, vehicleId, timeout: 15000});
    const withoutTimeout = await api.gps.vehiclePositions.get({token, jwtToken, provider, vehicleId});
    assert.deepStrictEqual(withTimeout.config.timeout, 15000);
    assert.deepStrictEqual(withoutTimeout.config.timeout, 4000);
  });
});
