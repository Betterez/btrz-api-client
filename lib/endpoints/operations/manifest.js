function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(r) { for (var t = 1; t < arguments.length; t++) { var o = null != arguments[t] ? arguments[t] : {}; t % 2 ? ownKeys(Object(o), !0).forEach(function (t) { _defineProperty(r, t, o[t]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(r, Object.getOwnPropertyDescriptors(o)) : ownKeys(Object(o)).forEach(function (e) { Object.defineProperty(r, e, Object.getOwnPropertyDescriptor(o, e)); }); } return r; }
function _defineProperty(r, t, o) { return (t = _toPropertyKey(t)) in r ? Object.defineProperty(r, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : r[t] = o, r; }
function _toPropertyKey(r) { var o = _toPrimitive(r, "string"); return "symbol" == typeof o ? o : o + ""; }
function _toPrimitive(t, e) { if ("object" != typeof t && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != typeof (o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
const {
  authorizationHeaders
} = require("./../endpoints_helpers.js");

/**
 * Query params for GET /manifests (btrz-api-operations). See get-manifests getSpec().
 * @typedef {Object} ManifestsListQuery
 * @property {string} [providerIds] - Provider IDs of the manifests
 * @property {string} [routeIds] - Route IDs
 * @property {string} [scheduleIds] - Schedule IDs
 * @property {string} [date] - Date (yyyy-mm-dd)
 * @property {string} [dateFrom] - Start date range (yyyy-mm-dd)
 * @property {string} [dateTo] - End date range (yyyy-mm-dd)
 * @property {string} [seatmapId] - Seatmap ID
 * @property {string} [vehicleId] - Inventory vehicle document ID (MongoDB ObjectId). Filters by manifest.vehicleId. Legacy exact display-name matching may still resolve server-side; do not rely on it for new clients
 * @property {string} [assignedUserId] - Assigned user ID
 * @property {boolean} [dispatched] - If manifest was dispatched
 * @property {boolean} [reviewed] - If manifest was reviewed
 * @property {string} [sendToSAP] - If manifest should be sent to SAP
 * @property {string} [operatingCompanyId] - Operating company ID
 * @property {number} [vehicleFrom] - First vehicle id (range)
 * @property {number} [vehicleTo] - Last vehicle id (range)
 * @property {string} [dispatchedStatus] - Filter by dispatched status
 * @property {boolean} [manifestOnly] - If only manifest (no ticket info)
 * @property {string} [status] - Comma-separated manifest statuses
 */

/**
 * Body for PUT /manifests (btrz-api-operations ManifestSaveData). See put-manifest.
 * @typedef {Object} ManifestSaveData
 * @property {string} routeId - Route ID
 * @property {string} scheduleId - Schedule ID
 * @property {string} date - Date in YYYY-MM-DD format
 * @property {string} [busSelected] - Human-readable vehicle name to assign or clear (legacy). Resolves by exact inventory name only when inventoryVehicleId is not provided. When inventoryVehicleId is also provided, the server resolves only by that ID and persists the resolved name for display/audit. Empty string unassigns only when inventoryVehicleId is absent
 * @property {string} [inventoryVehicleId] - Stable inventory vehicle document ID (MongoDB ObjectId as string). When provided, bus assignment resolves only by this ID; there is no fallback to busSelected name. BUS_NOT_FOUND when the target vehicle cannot be resolved (invalid, disabled, deleted, or other account). Not returned when cleaning up a previous assignment whose vehicle was renamed or removed
 * @property {number} [capacity] - Manifest capacity
 * @property {string} [seatMapId] - Seatmap ID
 * @property {string} [comments] - Comments
 */

/**
 * Query params for PUT /manifests (btrz-api-operations). See put-manifest getSpec().
 * @typedef {Object} ManifestSaveQuery
 * @property {string} providerId - Provider ID (required)
 * @property {string} [manifestId] - Manifest ID to update (omit to create)
 * @property {boolean} [bypassBusValidation] - Bypass bus validation
 */

/**
 * Query params for PATCH /manifests (btrz-api-operations). See patch-manifest getSpec().
 * @typedef {Object} ManifestPatchQuery
 * @property {string} providerId - Provider ID (required)
 * @property {string} [routeId] - Route ID for update_schedule
 * @property {string} [scheduleId] - New schedule ID for update_schedule
 * @property {string} [oldScheduleId] - Old schedule ID for update_schedule
 * @property {string} [overrideCancelledStatusLock] - "true" asks update_schedule to ignore the cancelled-manifest status lock when the caller can update /operations/manifests/override-cancelled-status. Any other value, or a caller without that permission, keeps today's status rule. Other schedule fields still update. This query does not return 401.
 * @property {string} [accommodateOnAnySeat] - "true" to assign missing seats to any available
 * @property {string} [newdesign] - "true" when using new seatmap design
 */

/**
 * assign_bus operation item for PATCH /manifests (btrz-api-operations ManifestUpdateOperation). See patch-manifest.
 * @typedef {Object} ManifestPatchAssignBusOperation
 * @property {"assign_bus"} op - Operation type
 * @property {Object} manifest - Manifest data to update (ManifestUpdateCapacityNotificationSent)
 * @property {string} [busId] - Case-sensitive inventory vehicle display name (legacy). Used only when inventoryVehicleId is not provided
 * @property {string} [inventoryVehicleId] - Stable inventory vehicle document ID. When provided, the vehicle is resolved only by this ID (no name fallback); busId is persisted as the resolved vehicle name for display and audit. BUS_NOT_FOUND if the ID does not resolve (missing, disabled, deleted, or other account)
 */

/**
 * Query params for GET /outlook-manifests (btrz-api-operations). See get-outlook-manifests getSpec().
 * @typedef {Object} OutlookManifestsListQuery
 * @property {string} providerId - Provider ID (required)
 * @property {string} productId - Product ID (required)
 * @property {string} from - Start date (required, yyyy-mm-dd)
 * @property {string} to - End date (required, yyyy-mm-dd, max 1 month range)
 * @property {string} [scheduleName] - Schedule name filter
 * @property {string} [loadFactorFrom] - Min load factor
 * @property {string} [loadFactorTo] - Max load factor
 * @property {string} [timeFrom] - Min time filter
 * @property {string} [timeTo] - Max time filter
 * @property {string} [originId] - Origin station id
 * @property {string} [destinationId] - Destination station id
 * @property {string} [amenityGroupId] - Amenity group id
 * @property {string} [userId] - Only manifests with this user assigned
 * @property {string} [withAssignedUsers] - Filter by assigned users (true/false)
 * @property {string} [status] - Comma-separated statuses (published, paused, planned, canceled)
 * @property {boolean} [isExtraRun] - Only extra run trips
 * @property {boolean} [minimalPayload] - Minimal data for five day outlook
 * @property {string} [labelId] - Label id filter
 * @property {boolean} [dispatched] - Only dispatched manifests
 */

/**
 * Query params for PUT /manifests/:manifestKey/driver-relays (btrz-api-operations). See put-driver-relays-handler getSpec().
 * @typedef {Object} ManifestDriverRelaysQuery
 * @property {boolean} [bypassValidations] - If true, bypass driver validations
 */

/**
 * Query params for GET /manifests/item-capacity-over-limit (btrz-api-operations).
 * @typedef {Object} ItemCapacityOverLimitQuery
 * @property {string} itemId - Catalog item id (sourceItemId)
 * @property {number|string} limit - Proposed Manifest Item Capacity Limit (>= 1)
 * @property {number|string} [page] - Page number (>= 1)
 */

/**
 * Query params for GET /manifests/item-capacity-used (btrz-api-operations).
 * @typedef {Object} ItemCapacityUsedQuery
 * @property {string} routeId - Route id
 * @property {string} scheduleId - Schedule id (manifest schedule key)
 * @property {string} date - Travel date yyyy-mm-dd
 * @property {string} fromId - Origin station id
 * @property {string} toId - Destination station id
 * @property {string} [itemIds] - Optional comma-separated catalog item ids
 */

/**
 * Factory for manifests API (btrz-api-operations).
 * @param {Object} deps
 * @param {import("axios").AxiosInstance} deps.client
 * @param {{ getToken: function(): string }} [deps.internalAuthTokenProvider]
 * @returns {Object} manifest API methods
 */
// eslint-disable-next-line max-statements
function manifestFactory({
  client,
  internalAuthTokenProvider
}) {
  /**
   * POST /manifests/dispatch/reporting - create dispatch reporting.
   * @param {Object} opts
   * @param {string} [opts.token] - API key
   * @param {string} [opts.jwtToken] - JWT or internal auth symbol
   * @param {Object} [opts.headers] - Optional headers
   * @param {Object} opts.data - Request body
   * @returns {Promise<import("axios").AxiosResponse>}
   */
  function createDispatchReporting({
    token,
    jwtToken,
    headers,
    data
  }) {
    return client({
      url: "/manifests/dispatch/reporting",
      method: "post",
      headers: authorizationHeaders({
        token,
        jwtToken,
        internalAuthTokenProvider,
        headers
      }),
      data
    });
  }

  /**
   * PUT manifests/:manifestId/dispatch/reporting - update dispatch reporting.
   * @param {Object} opts
   * @param {string} [opts.token] - API key
   * @param {string} [opts.jwtToken] - JWT or internal auth symbol
   * @param {Object} [opts.headers] - Optional headers
   * @param {string} opts.manifestId - Manifest id
   * @param {Object} opts.data - Request body
   * @returns {Promise<import("axios").AxiosResponse>}
   */
  function updateDispatchReporting({
    token,
    jwtToken,
    headers,
    manifestId,
    data
  }) {
    return client({
      url: `manifests/${manifestId}/dispatch/reporting`,
      method: "put",
      headers: authorizationHeaders({
        token,
        jwtToken,
        internalAuthTokenProvider,
        headers
      }),
      data
    });
  }

  /**
   * POST manifests/:manifestId/dispatches - dispatch manifest. API does not accept query params.
   * @param {Object} opts
   * @param {string} [opts.token] - API key
   * @param {string} [opts.jwtToken] - JWT or internal auth symbol
   * @param {Object} [opts.headers] - Optional headers
   * @param {string} opts.manifestId - Manifest id
   * @param {Object} opts.data - Request body
   * @returns {Promise<import("axios").AxiosResponse>}
   */
  function dispatch({
    token,
    jwtToken,
    headers,
    manifestId,
    data,
    query
  }) {
    return client({
      url: `manifests/${manifestId}/dispatches`,
      method: "post",
      headers: authorizationHeaders({
        token,
        jwtToken,
        internalAuthTokenProvider,
        headers
      }),
      data,
      params: query
    });
  }

  /**
   * GET /manifests - list manifests.
   * @param {Object} opts
   * @param {string} [opts.token] - API key
   * @param {string} [opts.jwtToken] - JWT or internal auth symbol
   * @param {ManifestsListQuery} [opts.query] - Query params (all optional)
   * @param {Object} [opts.headers] - Optional headers
   * @returns {Promise<import("axios").AxiosResponse>}
   */
  function get({
    token,
    jwtToken,
    query = {},
    headers
  }) {
    return client({
      url: "/manifests",
      method: "get",
      params: query,
      headers: authorizationHeaders({
        token,
        jwtToken,
        internalAuthTokenProvider,
        headers
      })
    });
  }

  /**
   * GET /manifests/item-capacity-over-limit - future manifests over a proposed item capacity limit.
   * @param {Object} opts
   * @param {string} [opts.token] - API key
   * @param {string} [opts.jwtToken] - JWT or internal auth symbol
   * @param {ItemCapacityOverLimitQuery} opts.query - itemId, limit, optional page
   * @param {Object} [opts.headers] - Optional headers
   * @returns {Promise<import("axios").AxiosResponse>}
   */
  function itemCapacityOverLimit({
    token,
    jwtToken,
    query = {},
    headers
  }) {
    return client({
      url: "/manifests/item-capacity-over-limit",
      method: "get",
      params: query,
      headers: authorizationHeaders({
        token,
        jwtToken,
        internalAuthTokenProvider,
        headers
      })
    });
  }

  /**
   * GET /manifests/item-capacity-used - path max qty used per attach-to-ticket item.
   * @param {Object} opts
   * @param {string} [opts.token] - API key
   * @param {string} [opts.jwtToken] - JWT or internal auth symbol
   * @param {ItemCapacityUsedQuery} opts.query - routeId, scheduleId, date, fromId, toId, optional itemIds
   * @param {Object} [opts.headers] - Optional headers
   * @returns {Promise<import("axios").AxiosResponse>}
   */
  function itemCapacityUsed({
    token,
    jwtToken,
    query = {},
    headers
  }) {
    return client({
      url: "/manifests/item-capacity-used",
      method: "get",
      params: query,
      headers: authorizationHeaders({
        token,
        jwtToken,
        internalAuthTokenProvider,
        headers
      })
    });
  }

  /**
   * GET /manifests/:manifestId - get manifest by id. API does not accept query params.
   * @param {Object} opts
   * @param {string} [opts.token] - API key
   * @param {string} [opts.jwtToken] - JWT or internal auth symbol
   * @param {string} opts.manifestId - Manifest id
   * @param {Object} [opts.headers] - Optional headers
   * @returns {Promise<import("axios").AxiosResponse>}
   */
  function getById({
    token,
    jwtToken,
    manifestId,
    query = {},
    headers
  }) {
    return client({
      url: `/manifests/${manifestId}`,
      method: "get",
      params: query,
      headers: authorizationHeaders({
        token,
        jwtToken,
        internalAuthTokenProvider,
        headers
      })
    });
  }

  /**
   * PUT /manifests/status - bulk update manifest status.
   * @param {Object} opts
   * @param {string} [opts.token] - API key
   * @param {string} [opts.jwtToken] - JWT or internal auth symbol
   * @param {Object} opts.data - Request body
   * @param {"sync" | "async"} opts.mode - Call mode. "sync" by default
   * @param {Object} [opts.headers] - Optional headers
   * @returns {Promise<import("axios").AxiosResponse>}
   */
  function statusBulkUpdate({
    token,
    jwtToken,
    data,
    headers,
    mode
  }) {
    const params = {
      mode: "sync"
    };
    if (mode) {
      params.mode = mode;
    }
    return client({
      url: "/manifests/status",
      params,
      method: "put",
      headers: authorizationHeaders({
        token,
        jwtToken,
        internalAuthTokenProvider,
        headers
      }),
      data
    });
  }

  /**
   * POST /all-manifests - get all manifests (POST body for large query).
   * @param {Object} opts
   * @param {string} [opts.token] - API key
   * @param {string} [opts.jwtToken] - JWT or internal auth symbol
   * @param {string} [opts.providerId] - Provider id
   * @param {Object} opts.data - Request body
   * @param {Object} [opts.headers] - Optional headers
   * @returns {Promise<import("axios").AxiosResponse>}
   */
  function getAll({
    token,
    jwtToken,
    providerId,
    data,
    headers
  }) {
    // an HTTP POST request is used to send the query data in the request body because the query may be very large.
    return client({
      url: "/all-manifests",
      method: "post",
      params: {
        providerId
      },
      headers: authorizationHeaders({
        token,
        jwtToken,
        internalAuthTokenProvider,
        headers
      }),
      data
    });
  }

  /**
   * GET /outlook-manifests - outlook manifests.
   * @param {Object} opts
   * @param {string} [opts.token] - API key
   * @param {string} [opts.jwtToken] - JWT or internal auth symbol
   * @param {OutlookManifestsListQuery} [opts.query] - Query params (providerId, productId, from, to required)
   * @param {Object} [opts.headers] - Optional headers
   * @returns {Promise<import("axios").AxiosResponse>}
   */
  function outlook({
    token,
    jwtToken,
    query = {},
    headers
  }) {
    return client({
      url: "/outlook-manifests",
      method: "get",
      params: query,
      headers: authorizationHeaders({
        token,
        jwtToken,
        internalAuthTokenProvider,
        headers
      })
    });
  }

  /**
   * PATCH /manifests - patch manifests.
   * @param {Object} opts
   * @param {string} [opts.token] - API key
   * @param {string} [opts.jwtToken] - JWT or internal auth symbol
   * @param {ManifestPatchQuery} [opts.query] - Query params (providerId required)
   * @param {Array<ManifestPatchAssignBusOperation|Object>} opts.operations - Predefined operations (e.g. assign_bus, remove_bus, add_tickets). assign_bus vehicle fields: see ManifestPatchAssignBusOperation
   * @param {Object} [opts.headers] - Optional headers
   * @returns {Promise<import("axios").AxiosResponse>} PatchedManifest; 400 BUS_NOT_FOUND (assign_bus target vehicle only; no name fallback when inventoryVehicleId is sent), INVALID_OPERATION, MANIFEST_ALREADY_DISPATCHED
   */
  function patch({
    token,
    jwtToken,
    query = {},
    operations,
    headers
  }) {
    return client({
      url: "/manifests",
      method: "patch",
      params: query,
      headers: authorizationHeaders({
        token,
        jwtToken,
        internalAuthTokenProvider,
        headers
      }),
      data: {
        operations
      }
    });
  }

  /**
   * PUT /manifests - save manifest.
   * @param {Object} opts
   * @param {string} [opts.token] - API key
   * @param {string} [opts.jwtToken] - JWT or internal auth symbol
   * @param {string} [opts.providerId] - Provider id (required by API as query)
   * @param {ManifestSaveData} opts.data - Request body
   * @param {Object} [opts.headers] - Optional headers
   * @param {ManifestSaveQuery} [opts.query] - Query params (providerId required; manifestId, bypassBusValidation optional)
   * @returns {Promise<import("axios").AxiosResponse>}
   */
  function save({
    token,
    jwtToken,
    providerId,
    data,
    headers,
    query = {}
  }) {
    return client({
      url: "/manifests",
      method: "put",
      params: _objectSpread({
        providerId,
        manifestId: data.manifestId
      }, query),
      headers: authorizationHeaders({
        token,
        jwtToken,
        internalAuthTokenProvider,
        headers
      }),
      data
    });
  }

  /**
   * POST /manifests/:manifestId/users - add user to manifest.
   * @param {Object} opts
   * @param {string} [opts.token] - API key
   * @param {string} [opts.jwtToken] - JWT or internal auth symbol
   * @param {string} opts.manifestId - Manifest id
       * @param {Object} opts.data - Request body
   * @param {Object} [opts.headers] - Optional headers
   * @returns {Promise<import("axios").AxiosResponse>}
   */
  function addUser({
    token,
    jwtToken,
    manifestId,
    query = {},
    data,
    headers
  }) {
    return client({
      url: `/manifests/${manifestId}/users`,
      method: "post",
      headers: authorizationHeaders({
        token,
        jwtToken,
        internalAuthTokenProvider,
        headers
      }),
      params: query,
      data
    });
  }

  /**
   * DELETE /manifests/:manifestId/users/:userId - remove user from manifest.
   * @param {Object} opts
   * @param {string} [opts.token] - API key
   * @param {string} [opts.jwtToken] - JWT or internal auth symbol
   * @param {string} opts.manifestId - Manifest id
   * @param {string} opts.userId - User id
   * @param {Object} [opts.headers] - Optional headers
   * @returns {Promise<import("axios").AxiosResponse>}
   */
  function removeUser({
    token,
    jwtToken,
    manifestId,
    userId,
    headers
  }) {
    return client({
      url: `/manifests/${manifestId}/users/${userId}`,
      method: "delete",
      headers: authorizationHeaders({
        token,
        jwtToken,
        internalAuthTokenProvider,
        headers
      })
    });
  }

  /**
   * POST /manifests/:manifestId/capacity-exceptions - add capacity exception.
   * @param {Object} opts
   * @param {string} [opts.token] - API key
   * @param {string} [opts.jwtToken] - JWT or internal auth symbol
   * @param {string} opts.manifestId - Manifest id
       * @param {Object} opts.data - Request body
   * @param {Object} [opts.headers] - Optional headers
   * @returns {Promise<import("axios").AxiosResponse>}
   */
  function addCapacityException({
    token,
    jwtToken,
    manifestId,
    query = {},
    data,
    headers
  }) {
    return client({
      url: `/manifests/${manifestId}/capacity-exceptions`,
      method: "post",
      headers: authorizationHeaders({
        token,
        jwtToken,
        internalAuthTokenProvider,
        headers
      }),
      params: query,
      data
    });
  }

  /**
   * GET /manifests/:manifestKey/fare-capacity-limits - get the manifest's per-fare capacity limit overrides.
   * @param {Object} opts
   * @param {string} [opts.token] - API key
   * @param {string} [opts.jwtToken] - JWT or internal auth symbol
   * @param {string} opts.manifestKey - Manifest id or {scheduleId}+{date}
   * @param {Object} [opts.headers] - Optional headers
   * @returns {Promise<import("axios").AxiosResponse>}
   */
  function getFareCapacityLimits({
    token,
    jwtToken,
    manifestKey,
    headers
  }) {
    return client({
      url: `/manifests/${manifestKey}/fare-capacity-limits`,
      method: "get",
      headers: authorizationHeaders({
        token,
        jwtToken,
        internalAuthTokenProvider,
        headers
      })
    });
  }

  /**
   * PUT /manifests/:manifestKey/fare-capacity-limits - replace the per-fare capacity limit overrides.
   * @param {Object} opts
   * @param {string} [opts.token] - API key
   * @param {string} [opts.jwtToken] - JWT or internal auth symbol
   * @param {string} opts.manifestKey - Manifest id or {scheduleId}+{date}
   * @param {Object} [opts.query] - Optional query, e.g. {routeId}
   * @param {Object} opts.data - Request body, {passengerLimitOverrides: [...]}
   * @param {Object} [opts.headers] - Optional headers
   * @returns {Promise<import("axios").AxiosResponse>}
   */
  function updateFareCapacityLimits({
    token,
    jwtToken,
    manifestKey,
    query = {},
    data,
    headers
  }) {
    return client({
      url: `/manifests/${manifestKey}/fare-capacity-limits`,
      method: "put",
      headers: authorizationHeaders({
        token,
        jwtToken,
        internalAuthTokenProvider,
        headers
      }),
      params: query,
      data
    });
  }

  /**
   * DELETE /manifests/:manifestId/capacity-exceptions/:exceptionId - remove capacity exception.
   * @param {Object} opts
   * @param {string} [opts.token] - API key
   * @param {string} [opts.jwtToken] - JWT or internal auth symbol
   * @param {string} opts.manifestId - Manifest id
   * @param {string} opts.exceptionId - Exception id
   * @param {Object} [opts.headers] - Optional headers
   * @returns {Promise<import("axios").AxiosResponse>}
   */
  function removeCapacityException({
    token,
    jwtToken,
    manifestId,
    exceptionId,
    headers
  }) {
    return client({
      url: `/manifests/${manifestId}/capacity-exceptions/${exceptionId}`,
      method: "delete",
      headers: authorizationHeaders({
        token,
        jwtToken,
        internalAuthTokenProvider,
        headers
      })
    });
  }

  /**
   * Query params for PUT /manifests/:manifestId/custom-fields/:internalId (btrz-api-operations).
   * @typedef {Object} ManifestCustomFieldUpdateQuery
   * @property {string} [legIndex] - Zero-based index of the leg whose custom field is replaced. Ignored when legOrigin is sent.
   * @property {string} [legOrigin] - Station id of the leg whose custom field is replaced. Takes precedence over legIndex.
   */

  /**
   * Body for PUT /manifests/:manifestId/custom-fields/:internalId (btrz-api-operations).
   * @typedef {Object} ManifestCustomFieldUpdate
   * @property {string|Object} value - Replacement value. A string for a root field or a scalar leg field such as boarding platform. An object with from and to for a station leg field.
   */

  /**
   * PUT /manifests/:manifestId/custom-fields/:internalId - replace one custom field value.
   * @param {Object} opts
   * @param {string} [opts.token] - API key
   * @param {string} [opts.jwtToken] - JWT or internal auth symbol
   * @param {Object} [opts.headers] - Optional headers
   * @param {string} opts.manifestId - Manifest id
   * @param {string} opts.internalId - Custom field definition id
   * @param {ManifestCustomFieldUpdate} opts.data - Request body
   * @param {ManifestCustomFieldUpdateQuery} [opts.query] - Leg selector. Omit both properties to replace a root custom field.
   * @returns {Promise<import("axios").AxiosResponse>}
   */
  function updateCustomField({
    token,
    jwtToken,
    headers,
    manifestId,
    internalId,
    data,
    query = {}
  }) {
    return client({
      url: `/manifests/${manifestId}/custom-fields/${internalId}`,
      method: "put",
      headers: authorizationHeaders({
        token,
        jwtToken,
        internalAuthTokenProvider,
        headers
      }),
      params: query,
      data
    });
  }

  /**
   * PUT /manifests/:manifestId/comments - update comment.
   * @param {Object} opts
   * @param {string} [opts.token] - API key
   * @param {string} [opts.jwtToken] - JWT or internal auth symbol
   * @param {string} opts.manifestId - Manifest id
       * @param {Object} opts.data - Request body
   * @param {Object} [opts.headers] - Optional headers
   * @returns {Promise<import("axios").AxiosResponse>}
   */
  function updateComment({
    token,
    jwtToken,
    manifestId,
    query = {},
    data,
    headers
  }) {
    return client({
      url: `/manifests/${manifestId}/comments`,
      method: "put",
      headers: authorizationHeaders({
        token,
        jwtToken,
        internalAuthTokenProvider,
        headers
      }),
      params: query,
      data
    });
  }

  /**
   * PUT /manifests/:manifestId/status - update manifest status.
   * @param {Object} opts
   * @param {string} [opts.token] - API key
   * @param {string} [opts.jwtToken] - JWT or internal auth symbol
   * @param {string} opts.manifestId - Manifest id
       * @param {Object} opts.data - Request body
   * @param {Object} [opts.headers] - Optional headers
   * @returns {Promise<import("axios").AxiosResponse>}
   */
  function updateStatus({
    token,
    jwtToken,
    manifestId,
    query = {},
    data,
    headers
  }) {
    return client({
      url: `/manifests/${manifestId}/status`,
      method: "put",
      headers: authorizationHeaders({
        token,
        jwtToken,
        internalAuthTokenProvider,
        headers
      }),
      params: query,
      data
    });
  }

  /**
   * GET /manifests/:manifestKey/sales-authorizations - get sales authorizations.
   * @param {Object} opts
   * @param {string} [opts.token] - API key
   * @param {string} [opts.jwtToken] - JWT or internal auth symbol
   * @param {string} opts.manifestKey - Manifest key
   * @param {Object} [opts.headers] - Optional headers
   * @returns {Promise<import("axios").AxiosResponse>}
   */
  function getSalesAuthorizations({
    token,
    jwtToken,
    manifestKey,
    query = {},
    headers
  }) {
    return client({
      url: `/manifests/${manifestKey}/sales-authorizations`,
      method: "get",
      params: query,
      headers: authorizationHeaders({
        token,
        jwtToken,
        internalAuthTokenProvider,
        headers
      })
    });
  }

  /** @type {{ create: function, open: function, close: function }} */
  const checkIn = {
    /**
     * POST /manifests/:manifestId/checkin/:legFromId - create check-in.
     * @param {Object} opts
     * @param {string} [opts.token] - API key
     * @param {string} [opts.jwtToken] - JWT or internal auth symbol
     * @param {Object} [opts.headers] - Optional headers
     * @param {Object} opts.data - Request body
     * @param {string} opts.manifestId - Manifest id
     * @param {string} opts.legFromId - Leg from id
     * @returns {Promise<import("axios").AxiosResponse>}
     */
    create({
      token,
      jwtToken,
      query = {},
      headers,
      data,
      manifestId,
      legFromId
    }) {
      return client({
        url: `/manifests/${manifestId}/checkin/${legFromId}`,
        method: "post",
        headers: authorizationHeaders({
          token,
          jwtToken,
          internalAuthTokenProvider,
          headers
        }),
        params: query,
        data
      });
    },
    /**
     * PATCH /manifests/:manifestId/checkin/:legFromId (open_check_in) - open check-in.
     * @param {Object} opts
     * @param {string} [opts.token] - API key
     * @param {string} [opts.jwtToken] - JWT or internal auth symbol
     * @param {Object} [opts.headers] - Optional headers
     * @param {string} opts.manifestId - Manifest id
     * @param {string} opts.legFromId - Leg from id
     * @returns {Promise<import("axios").AxiosResponse>}
     */
    open({
      token,
      jwtToken,
      query = {},
      headers,
      manifestId,
      legFromId
    }) {
      return client({
        url: `/manifests/${manifestId}/checkin/${legFromId}`,
        method: "patch",
        headers: authorizationHeaders({
          token,
          jwtToken,
          internalAuthTokenProvider,
          headers
        }),
        params: query,
        data: {
          operation: {
            name: "open_check_in"
          }
        }
      });
    },
    /**
     * PATCH /manifests/:manifestId/checkin/:legFromId (close_check_in) - close check-in.
     * @param {Object} opts
     * @param {string} [opts.token] - API key
     * @param {string} [opts.jwtToken] - JWT or internal auth symbol
     * @param {Object} [opts.headers] - Optional headers
     * @param {string} opts.manifestId - Manifest id
     * @param {string} opts.legFromId - Leg from id
     * @returns {Promise<import("axios").AxiosResponse>}
     */
    close({
      token,
      jwtToken,
      query = {},
      headers,
      manifestId,
      legFromId
    }) {
      return client({
        url: `/manifests/${manifestId}/checkin/${legFromId}`,
        method: "patch",
        headers: authorizationHeaders({
          token,
          jwtToken,
          internalAuthTokenProvider,
          headers
        }),
        params: query,
        data: {
          operation: {
            name: "close_check_in"
          }
        }
      });
    }
  };

  /** @type {{ update: function, tickets: { update: function, noshow: function } }} */
  const legs = {
    /**
     * PUT /manifests/:manifestId/legs/:legFromId - update leg.
     * @param {Object} opts
     * @param {string} [opts.token] - API key
     * @param {string} [opts.jwtToken] - JWT or internal auth symbol
     * @param {Object} opts.data - Request body
     * @param {Object} [opts.headers] - Optional headers
     * @param {string} opts.manifestId - Manifest id
     * @param {string} opts.legFromId - Leg from id
     * @returns {Promise<import("axios").AxiosResponse>}
     */
    update({
      token,
      jwtToken,
      data,
      query = {},
      headers,
      manifestId,
      legFromId
    }) {
      return client({
        url: `/manifests/${manifestId}/legs/${legFromId}`,
        method: "put",
        headers: authorizationHeaders({
          token,
          jwtToken,
          internalAuthTokenProvider,
          headers
        }),
        params: query,
        data
      });
    },
    tickets: {
      /**
       * PUT /manifests/:manifestId/legs/:legFromId/tickets/:ticketId - update leg ticket.
       * @param {Object} opts
       * @param {string} [opts.token] - API key
       * @param {string} [opts.jwtToken] - JWT or internal auth symbol
       * @param {Object} opts.data - Request body
      * @param {Object} [opts.headers] - Optional headers
       * @param {string} opts.manifestId - Manifest id
       * @param {string} opts.legFromId - Leg from id
       * @param {string} opts.ticketId - Ticket id
       * @returns {Promise<import("axios").AxiosResponse>}
       */
      update({
        token,
        jwtToken,
        data,
        query = {},
        headers,
        manifestId,
        legFromId,
        ticketId
      }) {
        return client({
          url: `/manifests/${manifestId}/legs/${legFromId}/tickets/${ticketId}`,
          method: "put",
          headers: authorizationHeaders({
            token,
            jwtToken,
            internalAuthTokenProvider,
            headers
          }),
          params: query,
          data
        });
      },
      /**
       * PUT /manifests/:manifestId/legs/:legFromId/tickets/:ticketId/noshow - mark ticket noshow.
       * @param {Object} opts
       * @param {string} [opts.token] - API key
       * @param {string} [opts.jwtToken] - JWT or internal auth symbol
      * @param {Object} [opts.headers] - Optional headers
       * @param {string} opts.manifestId - Manifest id
       * @param {string} opts.legFromId - Leg from id
       * @param {string} opts.ticketId - Ticket id
       * @returns {Promise<import("axios").AxiosResponse>}
       */
      noshow({
        token,
        jwtToken,
        query = {},
        headers,
        manifestId,
        legFromId,
        ticketId
      }) {
        return client({
          url: `/manifests/${manifestId}/legs/${legFromId}/tickets/${ticketId}/noshow`,
          method: "put",
          headers: authorizationHeaders({
            token,
            jwtToken,
            internalAuthTokenProvider,
            headers
          }),
          params: query
        });
      }
    }
  };
  const vehiclePositions = {
    /**
     * GET /manifests/:manifestKey/vehicle-positions - get the last reported position of the manifest's vehicle.
     * @param {Object} opts
     * @param {string} [opts.token] - API key
     * @param {string} [opts.jwtToken] - JWT or internal auth symbol
     * @param {string} opts.manifestKey - Manifest id, or schedule id and date
     * @param {Object} [opts.query] - Query params (providerId)
     * @param {Object} [opts.headers] - Optional headers
     * @returns {Promise<import("axios").AxiosResponse<{ vehiclePosition: Object }>>}
     */
    get({
      token,
      jwtToken,
      manifestKey,
      query = {},
      headers
    }) {
      return client({
        url: `/manifests/${encodeURIComponent(manifestKey)}/vehicle-positions`,
        params: query,
        headers: authorizationHeaders({
          token,
          jwtToken,
          internalAuthTokenProvider,
          headers
        })
      });
    }
  };
  const reports = {
    /**
     * GET /manifests/:id/reports - get manifest reports.
     * @param {Object} opts
     * @param {string} [opts.token] - API key
     * @param {string} [opts.jwtToken] - JWT or internal auth symbol
     * @param {string} [opts.responseType] - Response type (e.g. "json")
     * @param {string} opts.id - Manifest id
     * @param {Object} [opts.headers] - Optional headers
     * @returns {Promise<import("axios").AxiosResponse>}
     */
    get({
      token,
      jwtToken,
      query = {},
      responseType = "json",
      id,
      headers
    }) {
      return client({
        url: `/manifests/${id}/reports`,
        method: "get",
        responseType,
        params: query,
        headers: authorizationHeaders({
          token,
          jwtToken,
          internalAuthTokenProvider,
          headers
        })
      });
    }
  };
  const labels = {
    /**
     * POST /manifests/:manifestId/labels - add label.
     * @param {Object} opts
     * @param {string} [opts.token] - API key
     * @param {string} [opts.jwtToken] - JWT or internal auth symbol
     * @param {string} opts.manifestId - Manifest id
     * @param {Object} [opts.headers] - Optional headers
     * @param {Object} opts.data - Request body
     * @returns {Promise<import("axios").AxiosResponse>}
     */
    add({
      token,
      jwtToken,
      manifestId,
      query = {},
      headers,
      data
    }) {
      return client({
        url: `/manifests/${manifestId}/labels`,
        method: "post",
        headers: authorizationHeaders({
          token,
          jwtToken,
          internalAuthTokenProvider,
          headers
        }),
        params: query,
        data
      });
    },
    /**
     * DELETE /manifests/:manifestId/labels/:labelId - remove label.
     * @param {Object} opts
     * @param {string} [opts.token] - API key
     * @param {string} [opts.jwtToken] - JWT or internal auth symbol
     * @param {string} opts.manifestId - Manifest id
     * @param {string} opts.labelId - Label id
     * @param {Object} [opts.headers] - Optional headers
     * @returns {Promise<import("axios").AxiosResponse>}
     */
    remove({
      token,
      jwtToken,
      manifestId,
      labelId,
      headers
    }) {
      return client({
        url: `/manifests/${manifestId}/labels/${labelId}`,
        method: "delete",
        headers: authorizationHeaders({
          token,
          jwtToken,
          internalAuthTokenProvider,
          headers
        })
      });
    }
  };
  const tripClose = {
    /**
     * POST /manifests/:manifestId/trip-close - add trip close.
     * @param {Object} opts
     * @param {string} [opts.token] - API key
     * @param {string} [opts.jwtToken] - JWT or internal auth symbol
     * @param {string} opts.manifestId - Manifest id
     * @param {Object} [opts.headers] - Optional headers
     * @returns {Promise<import("axios").AxiosResponse>}
     */
    add({
      token,
      jwtToken,
      manifestId,
      query = {},
      headers
    }) {
      return client({
        url: `/manifests/${manifestId}/trip-close`,
        method: "post",
        headers: authorizationHeaders({
          token,
          jwtToken,
          internalAuthTokenProvider,
          headers
        }),
        params: query
      });
    }
  };
  const driverRelays = {
    /**
     * PUT /manifests/:manifestId/driver-relays - update driver relays.
     * @param {Object} opts
     * @param {string} [opts.token] - API key
     * @param {string} [opts.jwtToken] - JWT or internal auth symbol
     * @param {string} opts.manifestId - Manifest id
     * @param {ManifestDriverRelaysQuery} [opts.query] - Query params (bypassValidations optional)
     * @param {Object} [opts.headers] - Optional headers
     * @param {Object} opts.data - Request body
     * @returns {Promise<import("axios").AxiosResponse>}
     */
    update({
      token,
      jwtToken,
      manifestId,
      query = {
        bypassValidation: false
      },
      headers,
      data
    }) {
      return client({
        url: `/manifests/${manifestId}/driver-relays`,
        method: "put",
        headers: authorizationHeaders({
          token,
          jwtToken,
          internalAuthTokenProvider,
          headers
        }),
        params: query,
        data
      });
    }
  };
  const manifestsExceptions = {
    /**
     * PUT /manifests/:manifestKey/manifests-exceptions - update manifest exceptions.
     * @param {Object} opts
     * @param {string} [opts.token] - API key
     * @param {string} [opts.jwtToken] - JWT or internal auth symbol
     * @param {string} opts.manifestKey - Manifest key
     * @param {Object} opts.manifestException - Manifest exception payload
     * @param {Object} [opts.headers] - Optional headers
     * @returns {Promise<import("axios").AxiosResponse>}
     */
    update({
      token,
      jwtToken,
      manifestKey,
      manifestException,
      headers,
      query = {}
    }) {
      return client({
        url: `/manifests/${manifestKey}/manifests-exceptions`,
        method: "put",
        headers: authorizationHeaders({
          token,
          jwtToken,
          internalAuthTokenProvider,
          headers
        }),
        params: query,
        data: {
          manifestException
        }
      });
    }
  };

  /**
   * POST manifests/:manifestId/boarding/:stationId - board passengers at station.
   * @param {Object} opts
   * @param {string} [opts.token] - API key
   * @param {string} [opts.jwtToken] - JWT or internal auth symbol
   * @param {Object} [opts.headers] - Optional headers
   * @param {string} opts.manifestId - Manifest id
   * @param {string} opts.stationId - Station id
   * @param {Object} opts.data - Request body
   * @returns {Promise<import("axios").AxiosResponse>}
   */
  function stationBoarding({
    token,
    jwtToken,
    headers,
    manifestId,
    stationId,
    data,
    query
  }) {
    return client({
      url: `/manifests/${manifestId}/boarding/${stationId}`,
      method: "post",
      headers: authorizationHeaders({
        token,
        jwtToken,
        internalAuthTokenProvider,
        headers
      }),
      data,
      params: query
    });
  }

  /**
   * POST manifests/:manifestId/dispatch/:stationId - dispatch manifest at station.
   * @param {Object} opts
   * @param {string} [opts.token] - API key
   * @param {string} [opts.jwtToken] - JWT or internal auth symbol
   * @param {Object} [opts.headers] - Optional headers
   * @param {string} opts.manifestId - Manifest id
   * @param {string} opts.stationId - Station id
   * @param {Object} opts.data - Request body
   * @returns {Promise<import("axios").AxiosResponse>}
   */
  function stationDispatch({
    token,
    jwtToken,
    headers,
    manifestId,
    stationId,
    data,
    query
  }) {
    return client({
      url: `/manifests/${manifestId}/dispatch/${stationId}`,
      method: "post",
      headers: authorizationHeaders({
        token,
        jwtToken,
        internalAuthTokenProvider,
        headers
      }),
      data,
      params: query
    });
  }

  /**
   * POST manifests/:manifestId/sales-closure/:stationId - close sales at station.
   * @param {Object} opts
   * @param {string} [opts.token] - API key
   * @param {string} [opts.jwtToken] - JWT or internal auth symbol
   * @param {Object} [opts.headers] - Optional headers
   * @param {string} opts.manifestId - Manifest id
   * @param {string} opts.stationId - Station id
   * @param {Object} opts.data - Request body
   * @returns {Promise<import("axios").AxiosResponse>}
   */
  function stationSalesClosure({
    token,
    jwtToken,
    headers,
    manifestId,
    stationId,
    data,
    query
  }) {
    return client({
      url: `/manifests/${manifestId}/sales-closure/${stationId}`,
      method: "post",
      headers: authorizationHeaders({
        token,
        jwtToken,
        internalAuthTokenProvider,
        headers
      }),
      data,
      params: query
    });
  }
  return {
    get,
    getAll,
    getById,
    itemCapacityOverLimit,
    itemCapacityUsed,
    outlook,
    patch,
    save,
    addUser,
    removeUser,
    updateComment,
    updateCustomField,
    updateStatus,
    addCapacityException,
    removeCapacityException,
    getFareCapacityLimits,
    updateFareCapacityLimits,
    dispatch,
    updateDispatchReporting,
    createDispatchReporting,
    statusBulkUpdate,
    getSalesAuthorizations,
    manifestsExceptions,
    checkIn,
    legs,
    vehiclePositions,
    reports,
    labels,
    driverRelays,
    tripClose,
    stationBoarding,
    stationDispatch,
    stationSalesClosure
  };
}
module.exports = manifestFactory;