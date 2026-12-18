const assert = require("node:assert/strict");
const {
  axiosMock, expectRequest
} = require("./../../test-helpers.js");
const api = require("./../../../src/client.js").createApiClient({baseURL: "http://test.com"});

describe("inventory/vehicles", () => {
  const token = "I owe you a token";
  const jwtToken = "I owe you a JWT token";

  afterEach(() => {
    axiosMock.reset();
  });

  it("should create a vehicle", () => {
    axiosMock.onPost("/vehicles").reply(expectRequest({statusCode: 200, token, jwtToken}));
    return api.inventory.vehicles.create({
      jwtToken,
      token,
      vehicle: {
        name: "My vehicle"
      }
    });
  });

  it("should get all vehicles", () => {
    axiosMock.onGet("/vehicles").reply(expectRequest({statusCode: 200, token, jwtToken}));
    return api.inventory.vehicles.all({
      jwtToken,
      token,
      query: {}
    });
  });

  it("should update a vehicle", () => {
    const vehicleId = "1234";
    axiosMock.onPut(`/vehicles/${vehicleId}`).reply(expectRequest({statusCode: 200, token, jwtToken}));
    return api.inventory.vehicles.update({
      jwtToken,
      token,
      vehicleId,
      serviceType: {
        name: "My Updated vehicle it"
      }
    });
  });

  it("should get a vehicle", () => {
    const vehicleId = "1234";
    axiosMock.onGet(`/vehicles/${vehicleId}`).reply(expectRequest({statusCode: 200, token, jwtToken}));
    return api.inventory.vehicles.get({
      jwtToken,
      token,
      vehicleId
    });
  });

  it("should get a vehicle with the query", async () => {
    const vehicleId = "1234";
    const query = {providerId: "6261875eaad6f32745351fe2"};
    axiosMock.onGet(`/vehicles/${vehicleId}`).reply(expectRequest({statusCode: 200, token, jwtToken}));
    const httpResponse = await api.inventory.vehicles.get({jwtToken, token, vehicleId, query});
    assert.deepStrictEqual(httpResponse.config.params, query);
  });

  it("should delete a vehicle", () => {
    const vehicleId = "1234";
    axiosMock.onDelete(`/vehicles/${vehicleId}`).reply(expectRequest({statusCode: 200, token, jwtToken}));
    return api.inventory.vehicles.remove({
      jwtToken,
      token,
      vehicleId
    });
  });

  it("should assign a seatmap to a vehicle", () => {
    const vehicleId = "1234";
    axiosMock.onPost(`/vehicles/${vehicleId}/seatmaps`).reply(expectRequest({statusCode: 200, token, jwtToken}));
    return api.inventory.vehicles.seatmaps.create({
      jwtToken,
      token,
      vehicleId,
      seatmap: {
        seatMapId: "My vehicle"
      }
    });
  });

  it("should delete a seatmap", () => {
    const vehicleId = "1234";
    const seatMapId = "1234";
    axiosMock.onDelete(`/vehicles/${vehicleId}/seatmaps/${seatMapId}`).reply(expectRequest({statusCode: 200, token, jwtToken}));
    return api.inventory.vehicles.seatmaps.remove({
      jwtToken,
      token,
      vehicleId,
      seatMapId
    });
  });
});
