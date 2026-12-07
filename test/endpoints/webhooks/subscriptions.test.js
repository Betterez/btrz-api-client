const {axiosMock, expectRequest} = require("./../../test-helpers.js");
const api = require("./../../../src/client.js").createApiClient({baseURL: "http://test.com"});

describe("webhooks/subscriptions", () => {
  const token = "I owe you a token";
  const jwtToken = "I owe you a JWT token";

  afterEach(() => {
    axiosMock.restore();
  });

  it("should list subscriptions", () => {
    axiosMock.onGet("/subscriptions").reply(expectRequest({statusCode: 200, token, jwtToken}));
    return api.webhooks.subscriptions.all({token, jwtToken});
  });

  it("should get a subscription by id", () => {
    const id = "subscriptionId";
    axiosMock.onGet(`/subscriptions/${id}`).reply(expectRequest({statusCode: 200, token}));
    return api.webhooks.subscriptions.getById({token, id});
  });

  it("should delete a subscription by id", () => {
    const id = "subscriptionId";
    axiosMock.onDelete(`/subscriptions/${id}`).reply(expectRequest({statusCode: 200, token, jwtToken}));
    return api.webhooks.subscriptions.deleteById({token, id, jwtToken});
  });


  it("should create a subscription", () => {
    axiosMock.onPost("/subscriptions").reply(expectRequest({statusCode: 200, token, jwtToken}));
    return api.webhooks.subscriptions.create({
      jwtToken,
      token,
      subscription: {
        accumulateOn: "redemption",
        disabled: false,
        expirationDays: 20,
        name: "A subscription",
        terms: "webhooks subscription terms",
        paymentMethods: ["cash"],
        products: ["123123123"]
      }
    });
  });

  it("should list one subscription's history", () => {
    const id = "subscriptionId";
    axiosMock.onGet(`/subscriptions/${id}/history`).reply(expectRequest({statusCode: 200, token, jwtToken}));
    return api.webhooks.subscriptions.history({token, jwtToken, id});
  });

  it("should list account subscription history with the query params", () => {
    const query = {
      date_from: "2026-03-10",
      date_to: "2026-03-10",
      reason: "deleted",
      event: "ticket.created",
      url: "https://hooks.example/exact",
      changed_by: "user-9",
      page: 2,
      page_size: 20
    };
    axiosMock.onGet("/subscription-histories").reply(expectRequest({statusCode: 200, token, jwtToken, query}));
    return api.webhooks.subscriptions.histories({token, jwtToken, query});
  });

  it("should PUT a subscription", () => {
    const id = "123123123123";
    const subscription = {
      accumulateOn: "redemption",
      disabled: false,
      expirationDays: 20,
      name: "An updated subscription",
      terms: "Updated webhooks subscription terms",
      paymentMethods: ["cash"],
      products: ["123123123"]
    };
    axiosMock.onPut(`/subscriptions/${id}`).reply(expectRequest({statusCode: 200, token, jwtToken}));
    return api.webhooks.subscriptions.put({jwtToken, token, id, subscription});
  });
});
