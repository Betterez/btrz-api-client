const {
  axiosMock, expectRequest
} = require("./../../test-helpers.js");
const api = require("./../../../src/client.js").createApiClient({baseURL: "http://test.com"});

describe("accounts/megafy-settings", () => {
  const token = "I owe you a token";
  const jwtToken = "I owe you a JWT token";

  afterEach(() => {
    axiosMock.reset();
  });

  it("should get the megafy settings", () => {
    axiosMock.onGet("/megafy-settings").reply(expectRequest({statusCode: 200, token, jwtToken}));
    return api.accounts.megafySettings.get({
      jwtToken,
      token
    });
  });

  it("should get the megafy settings of a provider with the query", () => {
    const query = {providerId: "55ddf08bb33e862b7f0003de"};
    axiosMock.onGet("/megafy-settings").reply(expectRequest({statusCode: 200, token, jwtToken, query}));
    return api.accounts.megafySettings.get({
      jwtToken,
      token,
      query
    });
  });

  it("should update the megafy settings", () => {
    const megafySettings = {
      enabled: true,
      baseUrl: "https://megafy.test.com",
      token: "megafy-token"
    };
    axiosMock.onPut("/megafy-settings").reply(expectRequest({statusCode: 200, token, jwtToken, body: megafySettings}));
    return api.accounts.megafySettings.update({
      jwtToken,
      token,
      megafySettings
    });
  });
});
