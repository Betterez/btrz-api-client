const {
  authorizationHeaders
} = require("../endpoints_helpers.js");

/**
 * Query params for GET /terminal-payments/mit/:id (btrz-api-payments). See get-mit-by-id-handler getSpec().
 * @typedef {Object} TerminalPaymentsMitGetQuery
 * @property {string} [providerId] - Account provider (operator) ID; used by agencies/sellers; when omitted, authenticated account is used
 * @property {string} branchId - Branch id where payment started (required). Example: 00676
 * @property {string} companyId - Company id where payment started (required). Example: Z890
 * @property {string} date - Date when payment started; format dd/mm/yyyy (required)
 */

/**
 * Query params for PUT /terminal-payments/mit/:id (btrz-api-payments). See put-mit-handler getSpec().
 * @typedef {Object} TerminalPaymentsMitPutQuery
 * @property {string} [providerId] - Account provider (operator) ID; used by agencies/sellers
 */

/**
 * Factory for terminal payments API (btrz-api-payments).
 * @param {Object} deps
 * @param {import("axios").AxiosInstance} deps.client
 * @param {{ getToken: function(): string }} [deps.internalAuthTokenProvider]
 * @returns {{ mit: Object, clover: Object, webhooks: Object }}
 */
function terminalPaymentsFactory({
  client,
  internalAuthTokenProvider
}) {
  const mit = {
    /**
     * PUT /terminal-payments/mit/:terminalPaymentId - complete MIT terminal payment with result from terminal.
     * @param {Object} opts
     * @param {string} [opts.token] - API key
     * @param {string} [opts.jwtToken] - JWT or internal auth symbol
     * @param {string} opts.id - Terminal payment ID (UUID)
     * @param {{ result?: Object, paymentRequest: Object, orderId: string }} opts.terminalPayment
     * - Terminal payment data (result, paymentRequest, orderId)
     * @param {TerminalPaymentsMitPutQuery} [opts.query] - Optional providerId
     * @param {Object} [opts.headers] - Optional headers
     * @returns {Promise<import("axios").AxiosResponse<{ terminalPayment: Object }>>}
     * Rejects with 400 (WRONG_DATA, INVALID_TERMINALPAYMENT_ID,
     * INVALID_RESULT_OBJECT, MIT_*), 401, 404 (TERMINALPAYMENT_NOT_FOUND,
     * MIT_PAYMENT_NOT_FOUND), 409 (CANT_UPDATE_ORDER), 500.
     */
    update({
      token,
      jwtToken,
      id,
      terminalPayment,
      query = {},
      headers
    }) {
      return client({
        url: `/terminal-payments/mit/${id}`,
        method: "put",
        headers: authorizationHeaders({
          token,
          jwtToken,
          internalAuthTokenProvider,
          headers
        }),
        params: query,
        data: {
          terminalPayment
        }
      });
    },
    /**
     * GET /terminal-payments/mit/:terminalPaymentId - get MIT terminal payment result from MIT servers.
     * @param {Object} opts
     * @param {string} [opts.token] - API key
     * @param {string} [opts.jwtToken] - JWT or internal auth symbol
     * @param {string} opts.id - Terminal payment ID (UUID)
     * @param {TerminalPaymentsMitGetQuery} opts.query - branchId, companyId, date (required); optional providerId
     * @param {Object} [opts.headers] - Optional headers
     * @returns {Promise<import("axios").AxiosResponse<{ terminalPayment: Object }>>}
     * Rejects with 400 (WRONG_DATA, INVALID_TERMINALPAYMENT_ID,
     * INVALID_DATE, MIT_*), 401, 404 (TERMINALPAYMENT_NOT_FOUND,
     * MIT_PAYMENT_NOT_FOUND), 500.
     */
    get({
      token,
      jwtToken,
      id,
      query = {},
      headers
    }) {
      return client.get(`/terminal-payments/mit/${id}`, {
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
  const clover = {
    /**
     * POST /terminal-payments/clover/transactions/:transactionId/confirm - verify with Clover a payment
     * whose webhook never completed it. A paid payment completes it (outcome "confirmed"); a payment
     * Clover declined or voided also answers 200, with outcome "declined" (completed as failed).
     * @param {Object} opts
     * @param {string} opts.token - API key
     * @param {string} opts.jwtToken - JWT
     * @param {string} opts.transactionId - Transaction id
     * @param {string} [opts.cloverPaymentId] - Clover payment id; without it the payment is looked up by its reference
     * @param {string} [opts.providerId] - Provider whose Clover method took the payment, for an agency's transaction;
     * it must be the caller's account or a provider that shared its Clover method, else 400 WRONG_DATA and Clover is not called
     * (404 PAYMENT_METHOD_NOT_FOUND is when the caller's own clover_terminal method is missing)
     * @param {Object} [opts.headers] - Optional headers
     * @returns {Promise<import("axios").AxiosResponse<{ transactionId: string, cloverPaymentId: string, orderStatus?: string, outcome?: "confirmed" | "declined" }>>}
     * Rejects with 400 (WRONG_DATA, INVALID_PAYMENT_METHOD, CLOVER_PAYMENT_NOT_CONFIRMABLE,
     * CLOVER_PAYMENT_NOT_FOUND, CLOVER_PAYMENT_ID_REQUIRED, CLOVER_PAYMENT_NOT_FOR_TRANSACTION,
     * CLOVER_PAYMENT_NOT_APPROVED, CLOVER_AMOUNT_MISMATCH, CARD_NOT_ALLOWED_FOR_FINANCING_COST,
     * OTHER_PAYMENTS_ROLLED_BACK, CLOVER_ACCESS_TOKEN_INVALID),
     * 401, 404 (PAYMENT_METHOD_NOT_FOUND, TRANSACTION_NOT_FOUND),
     * 409 (CLOVER_PAYMENT_ALREADY_PROCESSING, SALE_NOT_CONFIRMED),
     * 502 (CLOVER_PAYMENT_FETCH_FAILED, FINANCING_COST_FETCH_FAILED, OAUTH_REFRESH_FAILED).
     */
    confirm({
      token,
      jwtToken,
      transactionId,
      cloverPaymentId,
      providerId,
      headers
    }) {
      const params = {};
      if (cloverPaymentId) {
        params.cloverPaymentId = cloverPaymentId;
      }
      if (providerId) {
        params.providerId = providerId;
      }
      return client({
        url: `/terminal-payments/clover/transactions/${transactionId}/confirm`,
        method: "post",
        headers: authorizationHeaders({
          token,
          jwtToken,
          internalAuthTokenProvider,
          headers
        }),
        params
      });
    }
  };
  const webhooks = {
    /**
     * POST /terminal-payments/webhooks/getnet/:providerId - Getnet Terminal webhook (inbound). API does not accept query params.
     * @param {Object} opts
     * @param {Object} opts.data - Getnet webhook payload (e.g. TrxResult, TrxReference, userId)
     * @param {string} opts.providerId - Provider (account) ID for getnet_terminal payment method
     * @param {Object} [opts.headers] - Optional headers
     * @param {string} [opts.token] - API key (optional when no userId in payload)
     * @param {string} [opts.jwtToken] - JWT or internal auth (required when userId is in payload)
     * @returns {Promise<import("axios").AxiosResponse<{ status: string }>>}
     * Rejects with 400 (INVALID_WEBHOOK_PAYLOAD), 401 (when userId present but
     * not authenticated), 404 (PAYMENT_NOT_FOUND_FOR_WEBHOOK_EVENT,
     * PAYMENT_METHOD_NOT_FOUND, USER_NOT_FOUND), 409 (CANT_UPDATE_ORDER), 500.
     */
    getnet({
      data,
      providerId,
      headers = {},
      token,
      jwtToken
    }) {
      const _headers = token && jwtToken ? authorizationHeaders({
        token,
        jwtToken,
        internalAuthTokenProvider,
        headers
      }) : headers;
      return client({
        url: `/terminal-payments/webhooks/getnet/${providerId}`,
        method: "post",
        headers: _headers,
        data
      });
    }
  };
  return {
    mit,
    clover,
    webhooks
  };
}
module.exports = terminalPaymentsFactory;