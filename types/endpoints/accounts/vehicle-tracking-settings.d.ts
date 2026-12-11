export = vehicleTrackingSettingsFactory;
/**
 * Factory for vehicle-tracking-settings API (btrz-api-accounts).
 * @param {Object} deps
 * @param {import("axios").AxiosInstance} deps.client
 * @param {{ getToken: function(): string }} [deps.internalAuthTokenProvider]
 * @returns {{ get: function, update: function, credentials: { get: function }, enabled: { get: function } }}
 */
declare function vehicleTrackingSettingsFactory({ client, internalAuthTokenProvider }: {
    client: import("axios").AxiosInstance;
    internalAuthTokenProvider?: {
        getToken: () => string;
    };
}): {
    get: Function;
    update: Function;
    credentials: {
        get: Function;
    };
    enabled: {
        get: Function;
    };
};
