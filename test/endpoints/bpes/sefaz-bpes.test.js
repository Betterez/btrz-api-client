const assert = require("node:assert/strict");
const {axiosMock, expectRequest} = require("../../test-helpers.js");
const api = require("../../../src/client.js").createApiClient({baseURL: "http://test.com"});

describe("bpes/sefaz-bpes", () => {
  const token = "I owe you a token";
  const jwtToken = "I owe you a JWT token";
  const tickets = [{_id: "ticket-1", longId: 1}, {_id: "ticket-2", longId: 2}];

  afterEach(() => {
    axiosMock.restore();
  });

  it("should POST the tickets to /sefaz-bpes inside payload, with the auth headers", () => {
    axiosMock.onPost("/sefaz-bpes").reply(expectRequest({statusCode: 200, token, jwtToken, body: {payload: {tickets}}}));
    return api.bpes.sefazBpes.create({token, jwtToken, tickets});
  });

  it("should return the authorization results as sent by the BPe facade", async () => {
    const results = [{
      betterezTicketId: "ticket-1",
      longId: 1,
      authorized: true,
      returnCode: 100,
      returnDescription: "BPe autorizado com sucesso",
      customFields: {
        bpeCode: "55001",
        bpeKey: "SPE310101234567890012345678901234567890123456",
        fiscalSerie: "1",
        authorizationProtocol: "1.2.20250427123456.1.234567890",
        authorizationDateTime: "2025-04-27T14:32:18-03:00"
      }
    }];
    axiosMock.onPost("/sefaz-bpes").reply(200, results);

    const response = await api.bpes.sefazBpes.create({token, jwtToken, tickets: tickets.slice(0, 1)});

    assert.equal(response.status, 200);
    assert.deepStrictEqual(response.data, results);
  });

  [
    [400, {code: "WRONG_DATA", message: "Fields with errors: id, mac", fields: ["id", "mac"]}],
    [403, {code: "MISSING_COMPANY_TOKEN", message: "Missing company token"}],
    [404, {code: "BPE_CONFIGURATION_NOT_FOUND", message: "We could not find a BPE configuration for this account"}],
    [503, {code: "BPE_SERVICE_UNAVAILABLE", message: "Buson app temporarily unavailable"}]
  ].forEach(([statusCode, body]) => {
    it(`should reject with the status and body of a ${statusCode} answer`, async () => {
      axiosMock.onPost("/sefaz-bpes").reply(statusCode, body);

      await assert.rejects(api.bpes.sefazBpes.create({token, jwtToken, tickets}), (err) => {
        assert.equal(err.response.status, statusCode);
        assert.deepStrictEqual(err.response.data, body);
        return true;
      });
    });
  });
});
