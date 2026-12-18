const {
  authorizationHeaders
} = require("../endpoints_helpers.js");

/**
 * Factory for vehicle-tracking-settings API (btrz-api-accounts).
 * @param {Object} deps
 * @param {import("axios").AxiosInstance} deps.client
 * @param {{ getToken: function(): string }} [deps.internalAuthTokenProvider]
 * @returns {{ get: function, update: function, credentials: { get: function }, enabled: { get: function } }}
 */
function vehicleTrackingSettingsFactory({
  client,
  internalAuthTokenProvider
}) {
  /**
   * GET /vehicle-tracking-settings/:provider - get the account's settings for a provider (secret masked).
   * @param {Object} opts
   * @param {string} [opts.token] - API key
   * @param {string} [opts.jwtToken] - JWT or internal auth symbol
   * @param {string} opts.provider - Provider name (e.g. "bykom")
   * @param {Object} [opts.query] - Query params
   * @param {Object} [opts.headers] - Optional headers
   * @returns {Promise<import("axios").AxiosResponse<{ vehicleTrackingSettings: Object }>>}
   */
  function get({
    token,
    jwtToken,
    provider,
    query = {},
    headers
  }) {
    return client({
      url: `/vehicle-tracking-settings/${encodeURIComponent(provider)}`,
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
   * PUT /vehicle-tracking-settings/:provider - update the account's settings for a provider.
   * @param {Object} opts
   * @param {string} [opts.token] - API key
   * @param {string} [opts.jwtToken] - JWT or internal auth symbol
   * @param {string} opts.provider - Provider name (e.g. "bykom")
   * @param {Object} opts.data - Settings payload (enabled, baseUrl, clientId, clientSecret)
   * @param {Object} [opts.headers] - Optional headers
   * @returns {Promise<import("axios").AxiosResponse<{ vehicleTrackingSettings: Object }>>}
   */
  function update({
    token,
    jwtToken,
    provider,
    data,
    headers
  }) {
    return client({
      url: `/vehicle-tracking-settings/${encodeURIComponent(provider)}`,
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
   * GET /vehicle-tracking-settings/:provider/credentials - internal: settings with the stored secret.
   * @param {Object} opts
   * @param {string} [opts.token] - API key
   * @param {string} [opts.jwtToken] - JWT or internal auth symbol
   * @param {string} opts.provider - Provider name (e.g. "bykom")
   * @param {Object} [opts.query] - Query params (providerId)
   * @param {Object} [opts.headers] - Optional headers
   * @returns {Promise<import("axios").AxiosResponse<{ vehicleTrackingSettings: Object }>>}
   */
  function getCredentials({
    token,
    jwtToken,
    provider,
    query = {},
    headers
  }) {
    return client({
      url: `/vehicle-tracking-settings/${encodeURIComponent(provider)}/credentials`,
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
   * GET /vehicle-tracking-settings/enabled - internal: the provider enabled for the account.
   * @param {Object} opts
   * @param {string} [opts.token] - API key
   * @param {string} [opts.jwtToken] - JWT or internal auth symbol
   * @param {Object} [opts.query] - Query params (providerId)
   * @param {Object} [opts.headers] - Optional headers
   * @returns {Promise<import("axios").AxiosResponse<{ vehicleTrackingSettings: { provider: string, enabled: boolean } }>>}
   *   Errors: 404 (VEHICLE_TRACKING_NOT_ENABLED)
   */
  function getEnabled({
    token,
    jwtToken,
    query = {},
    headers
  }) {
    return client({
      url: "/vehicle-tracking-settings/enabled",
      params: query,
      headers: authorizationHeaders({
        token,
        jwtToken,
        internalAuthTokenProvider,
        headers
      })
    });
  }
  return {
    get,
    update,
    credentials: {
      get: getCredentials
    },
    enabled: {
      get: getEnabled
    }
  };
}
module.exports = vehicleTrackingSettingsFactory;