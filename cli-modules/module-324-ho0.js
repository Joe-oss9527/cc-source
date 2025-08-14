var ho0 = E((bo0) => {
    Object.defineProperty(bo0, "__esModule", {
        value: !0
    });
    bo0.UPDATE_DETAIL_ERROR_MESSAGES = bo0.createUpdateDetails = void 0;
    var d_9 = (A, B, Q, Z, D, G) => {
        return {
            duration: Q,
            source: B,
            success: A,
            error: Z,
            sourceUrl: D,
            warnings: G
        }
    };
    bo0.createUpdateDetails = d_9;
    bo0.UPDATE_DETAIL_ERROR_MESSAGES = {
        NO_NETWORK_DATA: "No data was returned from the network. This may be due to a network timeout if a timeout value was specified in the options or ad blocker error."
    }
});