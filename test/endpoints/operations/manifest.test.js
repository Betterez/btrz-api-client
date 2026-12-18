const assert = require("node:assert/strict");
const {
  axiosMock, expectRequest
} = require("./../../test-helpers.js");
const api = require("./../../../src/client.js").createApiClient({
  baseURL: "http://test.com"
});

describe("operations/manifest", () => {
  const token = "I owe you a token";
  const jwtToken = "I owe you a JWT token";
  const providerId = "providerId";

  afterEach(() => {
    axiosMock.reset();
  });

  it("should get a manifest by routeId, scheduleId and date", () => {
    const query = {
      providerId,
      routeId: "2349283409238429348",
      scheduleId: "abc",
      date: "2017-10-10"
    };
    axiosMock.onGet("/manifests").reply(expectRequest({
      statusCode: 200, token
    }));
    return api.operations.manifest.get({
      token, jwtToken, query
    });
  });

  it("should get a manifest by manifestId", () => {
    const manifestId = "manifestId";
    axiosMock.onGet(`/manifests/${manifestId}`).reply(expectRequest({
      statusCode: 200, token
    }));
    return api.operations.manifest.getById({
      token, jwtToken, manifestId
    });
  });

  it("should get item capacity over limit manifests", async () => {
    const query = {
      itemId: "507f1f77bcf86cd799439011",
      limit: 5,
      page: 1
    };
    axiosMock.onGet("/manifests/item-capacity-over-limit").reply(expectRequest({
      statusCode: 200, token, jwtToken
    }));
    const call = await api.operations.manifest.itemCapacityOverLimit({
      token, jwtToken, query
    });
    assert.deepStrictEqual(call.config.params, query);
    return call;
  });

  it("should get item capacity used on a path", async () => {
    const query = {
      routeId: "507f1f77bcf86cd799439011",
      scheduleId: "5cab127c-2c70-4fea-9031-4131e2751cdb",
      date: "2035-07-20",
      fromId: "507f1f77bcf86cd799439012",
      toId: "507f1f77bcf86cd799439013",
      itemIds: "507f1f77bcf86cd799439014"
    };
    axiosMock.onGet("/manifests/item-capacity-used").reply(expectRequest({
      statusCode: 200, token, jwtToken
    }));
    const call = await api.operations.manifest.itemCapacityUsed({
      token, jwtToken, query
    });
    assert.deepStrictEqual(call.config.params, query);
    return call;
  });

  it("should get many manifests", () => {
    const data = {
      query: [{
        routeId: "2349283409238429348",
        scheduleId: "abc",
        date: "2019-10-10"
      }]
    };
    axiosMock.onPost("/all-manifests").reply(expectRequest({statusCode: 200, token, jwtToken}));
    return api.operations.manifest.getAll({token, jwtToken, providerId, data});
  });

  it("should get outlook manifests", () => {
    const query = {
      providerId,
      productId: "productId",
      date: "2018-01-01"
    };
    axiosMock.onGet("/outlook-manifests").reply(expectRequest({
      statusCode: 200, token, jwtToken
    }));
    return api.operations.manifest.outlook({
      token, jwtToken, query
    });
  });

  it("should patch a manifest", () => {
    axiosMock.onPatch("/manifests").reply(expectRequest({
      statusCode: 200, token, jwtToken
    }));
    return api.operations.manifest.patch({
      token, jwtToken, query: {providerId}, operations: {op: "add_tickets", tickets: []}
    });
  });

  it("should forward overrideCancelledStatusLock on a manifest patch", async () => {
    const query = {providerId, overrideCancelledStatusLock: "true"};
    axiosMock.onPatch("/manifests").reply(expectRequest({
      statusCode: 200, token, jwtToken
    }));
    const call = await api.operations.manifest.patch({
      token, jwtToken, query, operations: [{op: "update_schedule"}]
    });
    assert.deepStrictEqual(call.config.params, query);
  });

  it("should save a manifest", () => {
    const data = {
      manifestId: "manifestId",
      comments: "This is a comment!",
      capacity: 22
    };
    axiosMock.onPut("/manifests").reply(expectRequest({
      statusCode: 200, token, jwtToken
    }));
    return api.operations.manifest.save({
      token, jwtToken, providerId, data
    });
  });

  it("should add comment to the manifest", async () => {
    const manifestId = "theId";
    const data = {
      comment: {
        test: "The comment"
      }
    };

    // optional query
    const query = {
      accountId: providerId,
      routeId: "2349283409238429348",
      scheduleId: "abc",
      date: "2017-10-10"
    };
    axiosMock.onPut(`/manifests/${manifestId}/comments`).reply(expectRequest({statusCode: 201, token, jwtToken}));
    const call = await api.operations.manifest.updateComment({token, jwtToken, manifestId, data, query});
    assert.deepStrictEqual(call.config.params, query);
    return call;
  });

  it("should replace a manifest leg custom field value", async () => {
    const manifestId = "507f1f77bcf86cd799439011";
    const internalId = "bp-1";
    const data = {value: "B7"};
    const query = {legOrigin: "507f1f77bcf86cd799439012"};
    axiosMock.onPut(`/manifests/${manifestId}/custom-fields/${internalId}`).reply(expectRequest({
      statusCode: 200, token, jwtToken, body: data, query
    }));
    const call = await api.operations.manifest.updateCustomField({
      token, jwtToken, manifestId, internalId, data, query
    });
    assert.deepStrictEqual(call.config.params, query);
    return call;
  });

  it("should update the manifest status", async () => {
    const manifestId = "theId";
    const data = {
      status: {
        test: "canceled"
      }
    };

    // optional query
    const query = {
      accountId: providerId,
      routeId: "2349283409238429348",
      scheduleId: "abc",
      date: "2017-10-10"
    };
    axiosMock.onPut(`/manifests/${manifestId}/status`).reply(expectRequest({statusCode: 201, token, jwtToken}));
    const call = await api.operations.manifest.updateStatus({token, jwtToken, manifestId, data, query});
    assert.deepStrictEqual(call.config.params, query);
    return call;
  });

  it("should update the status of multiple manifests", async () => {
    const data = {
      status: "paused",
      manifests: [
        {
          scheduleId: "schedule1",
          date: "2023-10-15"
        },
        {
          scheduleId: "schedule2",
          date: "2023-10-16"
        }
      ]
    };

    axiosMock.onPut("/manifests/status").reply(expectRequest({statusCode: 200, token, jwtToken}));
    const call = await api.operations.manifest.statusBulkUpdate({token, jwtToken, data});
    assert.deepStrictEqual(JSON.parse(call.config.data), data);
    return call;
  });

  it("should add capacity exception to the manifest", async () => {
    const manifestId = "theId";
    const data = {
      capacityException: {
        fromId: "fromId",
        toId: "toId",
        capacity: 22
      }
    };

    // optional query
    const query = {
      accountId: providerId,
      routeId: "2349283409238429348",
      scheduleId: "abc",
      date: "2017-10-10"
    };
    axiosMock.onPost(`/manifests/${manifestId}/capacity-exceptions`).reply(expectRequest({statusCode: 201, token, jwtToken}));
    const call = await api.operations.manifest.addCapacityException({token, jwtToken, manifestId, data, query});
    assert.deepStrictEqual(call.config.params, query);
    return call;
  });

  it("should add capacity exception to the manifest", async () => {
    const manifestId = "theId";
    const exceptionId = "exceptionId";

    axiosMock.onDelete(`/manifests/${manifestId}/capacity-exceptions/${exceptionId}`).reply(expectRequest({
      statusCode: 201, token, jwtToken
    }));
    return api.operations.manifest.removeCapacityException({
      token, jwtToken, manifestId, exceptionId
    });
  });

  it("should read the fare capacity limits from the manifest", async () => {
    const manifestKey = "theId";

    axiosMock.onGet(`/manifests/${manifestKey}/fare-capacity-limits`).reply(expectRequest({statusCode: 200, token, jwtToken}));
    return api.operations.manifest.getFareCapacityLimits({token, jwtToken, manifestKey});
  });

  it("should replace the fare capacity limits on the manifest", async () => {
    const manifestKey = "theId";
    const data = {
      passengerLimitOverrides: [
        {fareId: "610aebf7476dc22c1f2d0fee", maxPassengers: 5},
        {fareId: "60b94ceb1516d01a41ccbbc4", unlimited: true}
      ]
    };

    axiosMock.onPut(`/manifests/${manifestKey}/fare-capacity-limits`).reply(expectRequest({statusCode: 200, token, jwtToken}));
    const call = await api.operations.manifest.updateFareCapacityLimits({token, jwtToken, manifestKey, data});
    assert.deepStrictEqual(JSON.parse(call.config.data), data);
    return call;
  });

  it("should replace the fare capacity limits addressed by a composite key, passing routeId", async () => {
    // routeId is required only when the composite key names a manifest that does not exist yet.
    const manifestKey = "5cab127c-2c70-4fea-9031-4131e2751cdb+2024-07-25";
    const data = {passengerLimitOverrides: []};
    const query = {routeId: "61a8d5e4adb79606bba26a3f"};

    axiosMock.onPut(`/manifests/${manifestKey}/fare-capacity-limits`).reply(expectRequest({statusCode: 200, token, jwtToken}));
    const call = await api.operations.manifest.updateFareCapacityLimits({token, jwtToken, manifestKey, data, query});
    assert.deepStrictEqual(call.config.params, query);
    return call;
  });

  it("should add user to the manifest", async () => {
    const manifestId = "theId";
    const data = {
      user: {
        userId: "theUserId"
      }
    };

    // optional query
    const query = {
      accountId: providerId,
      routeId: "2349283409238429348",
      scheduleId: "abc",
      date: "2017-10-10"
    };
    axiosMock.onPost(`/manifests/${manifestId}/users`).reply(expectRequest({statusCode: 201, token, jwtToken}));
    const call = await api.operations.manifest.addUser({token, jwtToken, manifestId, data, query});
    assert.deepStrictEqual(call.config.params, query);
    return call;
  });

  it("should remove a user from manifest", () => {
    const manifestId = "theId";
    const userId = "theUserId";

    axiosMock.onDelete(`/manifests/${manifestId}/users/${userId}`).reply(expectRequest({
      statusCode: 201, token, jwtToken
    }));
    return api.operations.manifest.removeUser({
      token, jwtToken, manifestId, userId
    });
  });

  it("should return a single manifest report", () => {
    const id = "12312312312312";
    axiosMock.onGet(`/manifests/${id}/reports`)
      .reply(expectRequest({
        statusCode: 200,
        token,
        jwtToken
      }));
    return api.operations.manifest.reports.get({token, jwtToken, query: {}, id});
  });

  it("should return manifest with dispatch information", () => {
    const manifestId = "12312312312312";
    const data = {
      user: {
        firstName: "Al",
        lastName: "Saunders",
        email: "al@betterez.com",
        shiftId: "649f20a95679910784326e81",
        shiftNumber: "S-WTN6LDX",
        shiftLocation: {
          name: "Houston (Tx)",
          stationId: "5d40d1f339861cba05a2aa3f",
          country: "US",
          province: "Texas"
        }
      }
    };
    axiosMock.onPost(`/manifests/${manifestId}/dispatches`)
      .reply(expectRequest({
        statusCode: 200,
        token,
        jwtToken
      }));
    return api.operations.manifest.dispatch({token, jwtToken, manifestId, data, query: {}});
  });

  it("should update the manifest with the dispatch reporting data", () => {
    const manifestId = "12312312312312";
    const data = {
      users: ["12312312312312", "23423423423423"],
      busId: "bus",
      distanceTraveled: 123,
      operatingCompanyName: "opCo"
    };
    axiosMock.onPut(`/manifests/${manifestId}/dispatch/reporting`)
      .reply(expectRequest({
        statusCode: 200,
        token,
        jwtToken
      }));
    return api.operations.manifest.updateDispatchReporting({token, jwtToken, manifestId, data});
  });

  it("should create a dispatch reporting", () => {
    const data = {
      dateFrom: "16/04/2024",
      dateTo: "18/04/2024"
    };
    axiosMock.onPost("/manifests/dispatch/reporting")
      .reply(expectRequest({
        statusCode: 200,
        token,
        jwtToken
      }));
    return api.operations.manifest.createDispatchReporting({token, jwtToken, data});
  });

  it("should get the position of a manifest's vehicle", async () => {
    const query = {providerId};
    axiosMock.onGet("/manifests/5f1c0a2b3c4d5e6f7a8b9c0d/vehicle-positions").reply(expectRequest({
      statusCode: 200, token, jwtToken, requireJwtTokenOnGet: true, query
    }));
    const httpResponse = await api.operations.manifest.vehiclePositions.get({
      token, jwtToken, manifestKey: "5f1c0a2b3c4d5e6f7a8b9c0d", query
    });
    assert.deepStrictEqual(httpResponse.status, 200);
  });

  it("should encode the manifest key when getting the position of its vehicle", async () => {
    axiosMock.onGet("/manifests/scheduleId%2B2026-12-15/vehicle-positions").reply(expectRequest({
      statusCode: 200, token, jwtToken, requireJwtTokenOnGet: true
    }));
    const httpResponse = await api.operations.manifest.vehiclePositions.get({
      token, jwtToken, manifestKey: "scheduleId+2026-12-15"
    });
    assert.deepStrictEqual(httpResponse.status, 200);
  });
});

describe("operations/manifest/legs/tickets/noshow", () => {
  const token = "I owe you a token";
  const jwtToken = "I owe you a JWT token";
  const headers = {};
  const query = {};

  afterEach(() => {
    axiosMock.reset();
  });

  it("should call the noShow endpoint with proper values", async () => {
    const manifestId = "1123581321345589144233";
    const legFromId = "idLeg";
    const ticketId = "idTicket";

    axiosMock.onPut(`/manifests/${manifestId}/legs/${legFromId}/tickets/${ticketId}/noshow`).reply((config) => {
      assert.ok([manifestId, legFromId, ticketId].some((item) => {
        return config.url.includes(item);
      }));
      assert.deepStrictEqual(config.headers.authorization, `Bearer ${jwtToken}`);
      assert.deepStrictEqual(config.headers["x-api-key"], token);
      return [200, {}];
    });
    return api.operations.manifest.legs.tickets.noshow({
      token, jwtToken, query, headers, manifestId, legFromId, ticketId
    });
  });
});

describe("operations/manifests/:manifestId/trip-close", () => {
  const token = "I owe you a token";
  const jwtToken = "I owe you a JWT token";

  afterEach(() => {
    axiosMock.reset();
  });
  it("should add a label to a manifest", async () => {
    const manifestId = "manifestId";
    const query = {
      routeId: "labelId",
      schedule: "schedule",
      date: "2020-12-01"
    };
    axiosMock.onPost(`/manifests/${manifestId}/trip-close`).reply(expectRequest({
      statusCode: 200, token, jwtToken
    }));
    return api.operations.manifest.tripClose.add({token, jwtToken, manifestId, query});
  });
});

describe("operations/manifests/:manifestId/labels", () => {
  const token = "I owe you a token";
  const jwtToken = "I owe you a JWT token";

  afterEach(() => {
    axiosMock.reset();
  });
  it("should add a label to a manifest", async () => {
    const manifestId = "manifestId";
    const data = {
      labelId: "labelId"
    };
    axiosMock.onPost(`/manifests/${manifestId}/labels`).reply(expectRequest({
      statusCode: 200, token, jwtToken
    }));
    return api.operations.manifest.labels.add({token, jwtToken, manifestId, data});
  });
  it("should remove a label from a manifest", async () => {
    const manifestId = "manifestId";
    const labelId = "labelId";
    axiosMock.onDelete(`/manifests/${manifestId}/labels/${labelId}`).reply(expectRequest({
      statusCode: 200, token, jwtToken
    }));
    return api.operations.manifest.labels.remove({token, jwtToken, manifestId, labelId});
  });
});

describe("operations/manifests/:manifestId/driver-relays", () => {
  const token = "I owe you a token";
  const jwtToken = "I owe you a JWT token";

  afterEach(() => {
    axiosMock.reset();
  });

  it("should call driver-relays endpoint", () => {
    const manifestId = "manifestId";
    const data = {
      driverRelays: []
    };
    const query = {bypassValidations: false};
    axiosMock.onPut(`/manifests/${manifestId}/driver-relays`).reply(expectRequest({
      statusCode: 200, token, jwtToken
    }));
    return api.operations.manifest.driverRelays.update({token, jwtToken, manifestId, data, query});
  });
});

describe("operations/manifests/:manifestKey/manifests-exceptions", () => {
  const token = "I owe you a token";
  const jwtToken = "I owe you a JWT token";

  afterEach(() => {
    axiosMock.reset();
  });
  it("should update a manifest exception", async () => {
    const manifestKey = "manifestKey";
    const manifestException = {
      legs: []
    };
    axiosMock.onPut(`/manifests/${manifestKey}/manifests-exceptions`).reply(expectRequest({
      statusCode: 200, token, jwtToken
    }));

    return api.operations.manifest.manifestsExceptions.update({token, jwtToken, manifestKey, manifestException});
  });
});

describe("operations/manifests/:manifestId/station operations", () => {
  const token = "I owe you a token";
  const jwtToken = "I owe you a JWT token";

  afterEach(() => {
    axiosMock.reset();
  });

  it("should board passengers at station", async () => {
    const manifestId = "manifestId";
    const stationId = "stationId";
    const data = {
      user: {
        firstName: "Test",
        lastName: "Testing",
        email: "test@betterez.com"
      }
    };
    const query = {bypassValidations: false};

    axiosMock.onPost(`/manifests/${manifestId}/boarding/${stationId}`).reply(expectRequest({
      statusCode: 200, token, jwtToken
    }));
    const call = await api.operations.manifest.stationBoarding({
      token, jwtToken, manifestId, stationId, data, query
    });
    assert.deepStrictEqual(JSON.parse(call.config.data), data);
    assert.deepStrictEqual(call.config.params, query);
    return call;
  });

  it("should dispatch manifest at station", async () => {
    const manifestId = "manifestId";
    const stationId = "stationId";
    const data = {
      user: {
        firstName: "Test",
        lastName: "Testing",
        email: "Test@betterez.com",
        shiftId: "649f20a95679910784326e81",
        shiftNumber: "S-WTN6LDX"
      }
    };
    const query = {bypassValidations: false};

    axiosMock.onPost(`/manifests/${manifestId}/dispatch/${stationId}`).reply(expectRequest({
      statusCode: 200, token, jwtToken
    }));
    const call = await api.operations.manifest.stationDispatch({
      token, jwtToken, manifestId, stationId, data, query
    });
    assert.deepStrictEqual(JSON.parse(call.config.data), data);
    assert.deepStrictEqual(call.config.params, query);
    return call;
  });

  it("should close sales at station", async () => {
    const manifestId = "manifestId";
    const stationId = "stationId";
    const data = {
      user: {
        firstName: "Test",
        lastName: "Testing",
        email: "Test@betterez.com"
      }
    };
    const query = {bypassValidations: false};

    axiosMock.onPost(`/manifests/${manifestId}/sales-closure/${stationId}`).reply(expectRequest({
      statusCode: 200, token, jwtToken
    }));
    const call = await api.operations.manifest.stationSalesClosure({
      token, jwtToken, manifestId, stationId, data, query
    });
    assert.deepStrictEqual(JSON.parse(call.config.data), data);
    assert.deepStrictEqual(call.config.params, query);
    return call;
  });
});
