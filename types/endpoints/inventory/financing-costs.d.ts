export = financingCostsFactory;
/**
 * @typedef {Object} FinancingCostValidity
 * @property {string|null} [issuer] - Bank or issuer offering the cost
 * @property {string[]} [bins] - Allowed 6-8 digit BINs; empty means any card of the brand
 * @property {string[]} [excludedBins] - BINs never allowed
 * @property {string|null} [validFrom] - First valid day (YYYY-MM-DD) in the account's time zone
 * @property {string|null} [validTo] - Last valid day (YYYY-MM-DD); null means no end
 */
/**
 * @typedef {Object} FinancingCostsQuery
 * @property {string} [providerId] - Provider account ID
 */
/**
 * Factory for financing-costs API (btrz-api-inventory).
 * @param {Object} deps
 * @param {import("axios").AxiosInstance} deps.client
 * @param {{ getToken: function(): string }} [deps.internalAuthTokenProvider]
 * @returns {{ all: function, get: function, create: function, update: function, remove: function, megafySync: function }}
 */
declare function financingCostsFactory({ client, internalAuthTokenProvider }: {
    client: import("axios").AxiosInstance;
    internalAuthTokenProvider?: {
        getToken: () => string;
    };
}): {
    all: Function;
    get: Function;
    create: Function;
    update: Function;
    remove: Function;
    megafySync: Function;
};
declare namespace financingCostsFactory {
    export { FinancingCostValidity, FinancingCostsQuery };
}
type FinancingCostsQuery = {
    /**
     * - Provider account ID
     */
    providerId?: string;
};
type FinancingCostValidity = {
    /**
     * - Bank or issuer offering the cost
     */
    issuer?: string | null;
    /**
     * - Allowed 6-8 digit BINs; empty means any card of the brand
     */
    bins?: string[];
    /**
     * - BINs never allowed
     */
    excludedBins?: string[];
    /**
     * - First valid day (YYYY-MM-DD) in the account's time zone
     */
    validFrom?: string | null;
    /**
     * - Last valid day (YYYY-MM-DD); null means no end
     */
    validTo?: string | null;
};
