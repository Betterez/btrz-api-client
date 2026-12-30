const {
  authorizationHeaders
} = require("./../endpoints_helpers.js");

/**
 * Query params for GET /megafy-settings (btrz-api-accounts). See get-handler getSpec().
 * @typedef {Object} MegafySettingsQuery
 * @property {string} [providerId] - Provider account id. An agency has to send a provider it sells for
 */

/**
 * State of the Megafy webhook; each field is null if it never happened
 * @typedef {Object} MegafyWebhookState
 * @property {{ sequence: number, at: string }|null} lastReceived
 * @property {{ sequence: number, at: string }|null} lastApplied
 * @property {{ sequence: number, eventId: string, code: string, at: string }|null} lastError
 */

/**
 * Factory for megafy-settings API (btrz-api-accounts). Megafy integration settings.
 * @param {Object} deps
 * @param {import("axios").AxiosInstance} deps.client
 * @param {{ getToken: function(): string }} [deps.internalAuthTokenProvider]
 * @returns {{ get: function, update: function }}
 */
function megafySettingsFactory({
  client,
  internalAuthTokenProvider
}) {
  /**
   * GET /megafy-settings – Get Megafy settings for the provider account. Requires BETTEREZ_APP JWT.
   * An agency that sends the providerId of a provider it sells for receives only { enabled }.
   * If user lacks read permission for /admin/integrations/megafy, returns 401 UNAUTHORIZED.
   * @param {Object} opts
   * @param {string} [opts.token] - API key
   * @param {string} [opts.jwtToken] - JWT or internal auth symbol
   * @param {MegafySettingsQuery} [opts.query] - Optional query params
   * @param {Object} [opts.headers] - Optional headers
   * @returns {Promise<import("axios").AxiosResponse<{ enabled: boolean, baseUrl?: string, token?: string, webhookSecret?: string, webhook?: MegafyWebhookState|null }>>}
   * @throws When response is 4xx/5xx (401 UNAUTHORIZED, 403 MEGAFY_SETTINGS_PROVIDER_ONLY, 500)
   */
  function get({
    token,
    jwtToken,
    query = {},
    headers
  }) {
    return client({
      url: "/megafy-settings",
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
   * PUT /megafy-settings – Update Megafy settings. Requires BETTEREZ_APP and update permission for
   * /admin/integrations/megafy. Token or webhookSecret absent or "******" keeps the stored one.
   * @param {Object} opts
   * @param {string} [opts.token] - API key
   * @param {string} [opts.jwtToken] - JWT or internal auth symbol
   * @param {{ enabled: boolean, baseUrl: string, token?: string, webhookSecret?: string }} opts.megafySettings - Settings to store
   * @param {Object} [opts.headers] - Optional headers
   * @returns {Promise<import("axios").AxiosResponse<{ enabled: boolean, baseUrl: string, token: string, webhookSecret: string }>>}
   * @throws When response is 4xx/5xx (400 MEGAFY_SETTINGS_INCOMPLETE, 401, 403 MEGAFY_SETTINGS_PROVIDER_ONLY, 500)
   */
  function update({
    token,
    jwtToken,
    megafySettings,
    headers
  }) {
    return client({
      url: "/megafy-settings",
      method: "put",
      headers: authorizationHeaders({
        token,
        jwtToken,
        internalAuthTokenProvider,
        headers
      }),
      data: megafySettings
    });
  }
  return {
    get,
    update
  };
}
module.exports = megafySettingsFactory;