const {
  authorizationHeaders
} = require("./../endpoints_helpers.js");

/**
 * Factory for vehicle positions API (btrz-api-gps).
 * @param {Object} deps
 * @param {import("axios").AxiosInstance} deps.client
 * @param {{ getToken: function(): string }} [deps.internalAuthTokenProvider]
 * @returns {{ get: function }}
 */
function vehiclePositionsFactory({
  client,
  internalAuthTokenProvider
}) {
  /**
   * GET /:provider/vehicles/:vehicleId/positions - internal: last position a vehicle reported to a tracking provider.
   * @param {Object} opts
   * @param {string} [opts.token] - API key
   * @param {string} [opts.jwtToken] - Internal auth symbol
   * @param {string} opts.provider - Provider name (e.g. "bykom")
   * @param {string} opts.vehicleId - Vehicle id
   * @param {Object} [opts.query] - Query params (providerId)
   * @param {Object} [opts.headers] - Optional headers
   * @param {number} [opts.timeout] - Milliseconds to wait for this call; the client's timeout when omitted
   * @returns {Promise<import("axios").AxiosResponse<{ vehiclePosition: Object }>>}
   */
  function get({
    token,
    jwtToken,
    provider,
    vehicleId,
    query = {},
    headers,
    timeout
  }) {
    return client({
      url: `/${encodeURIComponent(provider)}/vehicles/${encodeURIComponent(vehicleId)}/positions`,
      params: query,
      headers: authorizationHeaders({
        token,
        jwtToken,
        internalAuthTokenProvider,
        headers
      }),
      timeout
    });
  }
  return {
    get
  };
}
module.exports = vehiclePositionsFactory;