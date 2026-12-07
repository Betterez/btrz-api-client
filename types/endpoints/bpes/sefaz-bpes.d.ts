export = sefazBpesFactory;
/**
 * Factory for the BP-e authorization API (btrz-api-bpes).
 * @param {Object} deps
 * @param {import("axios").AxiosInstance} deps.client
 * @param {{ getToken: function(): string }} [deps.internalAuthTokenProvider]
 * @returns {{ create: function }}
 */
declare function sefazBpesFactory({ client, internalAuthTokenProvider }: {
    client: import("axios").AxiosInstance;
    internalAuthTokenProvider?: {
        getToken: () => string;
    };
}): {
    create: Function;
};
declare namespace sefazBpesFactory {
    export { BpeTicketCustomFields, BpeAuthorizationResult };
}
/**
 * Ticket custom field values from the SEFAZ answer, as returned by POST /sefaz-bpes.
 * Empty object when the ticket was not authorized.
 */
type BpeTicketCustomFields = {
    /**
     * - Authorized BP-e code
     */
    bpeCode?: string | null;
    /**
     * - BP-e key
     */
    bpeKey?: string | null;
    /**
     * - BP-e fiscal series
     */
    fiscalSerie?: string | null;
    /**
     * - SEFAZ authorization protocol
     */
    authorizationProtocol?: string | null;
    /**
     * - SEFAZ authorization date and time
     */
    authorizationDateTime?: string | null;
};
/**
 * SEFAZ authorization result of one submitted ticket (btrz-api-bpes BpeAuthorizationResult).
 */
type BpeAuthorizationResult = {
    /**
     * - _id of the submitted ticket
     */
    betterezTicketId: string;
    /**
     * - Ticket longId, sent to Buson as TicketId
     */
    longId: number;
    /**
     * - true when the return code is 100 or 150 and bpeCode is filled
     */
    authorized: boolean;
    /**
     * - SEFAZ return code; null when Buson sent no answer for the ticket
     */
    returnCode: number | null;
    /**
     * - SEFAZ return text; null when Buson sent no answer for the ticket
     */
    returnDescription: string | null;
    /**
     * - Values to store on the ticket
     */
    customFields: BpeTicketCustomFields;
};
