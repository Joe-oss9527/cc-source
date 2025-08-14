var t3A = E((r3A) => {
    Object.defineProperty(r3A, "__esModule", {
        value: !0
    });
    r3A.defaultEndpointResolver = void 0;
    var fAQ = cp(),
        ds1 = O7(),
        hAQ = s3A(),
        gAQ = new ds1.EndpointCache({
            size: 50,
            params: ["Endpoint", "Region", "UseDualStack", "UseFIPS"]
        }),
        uAQ = (A, B = {}) => {
            return gAQ.get(A, () => ds1.resolveEndpoint(hAQ.ruleSet, {
                endpointParams: A,
                logger: B.logger
            }))
        };
    r3A.defaultEndpointResolver = uAQ;
    ds1.customEndpointFunctions.aws = fAQ.awsEndpointFunctions
});