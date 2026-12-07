const {authorizationHeaders} = require("../endpoints_helpers.js");

/**
 * Ticket custom field values from the SEFAZ answer, as returned by POST /sefaz-bpes.
 * Empty object when the ticket was not authorized.
 * @typedef {Object} BpeTicketCustomFields
 * @property {string|null} [bpeCode] - Authorized BP-e code
 * @property {string|null} [bpeKey] - BP-e key
 * @property {string|null} [fiscalSerie] - BP-e fiscal series
 * @property {string|null} [authorizationProtocol] - SEFAZ authorization protocol
 * @property {string|null} [authorizationDateTime] - SEFAZ authorization date and time
 */

/**
 * SEFAZ authorization result of one submitted ticket (btrz-api-bpes BpeAuthorizationResult).
 * @typedef {Object} BpeAuthorizationResult
 * @property {string} betterezTicketId - _id of the submitted ticket
 * @property {number} longId - Ticket longId, sent to Buson as TicketId
 * @property {boolean} authorized - true when the return code is 100 or 150 and bpeCode is filled
 * @property {number|null} returnCode - SEFAZ return code; null when Buson sent no answer for the ticket
 * @property {string|null} returnDescription - SEFAZ return text; null when Buson sent no answer for the ticket
 * @property {BpeTicketCustomFields} customFields - Values to store on the ticket
 */

/**
 * Factory for the BP-e authorization API (btrz-api-bpes).
 * @param {Object} deps
 * @param {import("axios").AxiosInstance} deps.client
 * @param {{ getToken: function(): string }} [deps.internalAuthTokenProvider]
 * @returns {{ create: function }}
 */
function sefazBpesFactory({client, internalAuthTokenProvider}) {
  /**
   * POST /sefaz-bpes - authorizes the tickets at SEFAZ (normal BP-e).
   * Each ticket needs a longId: a positive integer, unique per account.
   * @param {Object} opts
   * @param {string} [opts.token] - API key
   * @param {string} [opts.jwtToken] - JWT or internal auth symbol
   * @param {Object[]} opts.tickets - Saved ticket documents to authorize (at least one)
   * @param {Object} [opts.headers] - Optional headers
   * @returns {Promise<import("axios").AxiosResponse<BpeAuthorizationResult[]>>} One result per ticket, in the order sent
   */
  function create({token, jwtToken, tickets, headers}) {
    return client({
      url: "/sefaz-bpes",
      method: "post",
      headers: authorizationHeaders({token, jwtToken, internalAuthTokenProvider, headers}),
      data: {payload: {tickets}}
    });
  }

  return {
    create
  };
}

module.exports = sefazBpesFactory;
