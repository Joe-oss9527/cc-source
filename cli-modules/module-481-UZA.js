var UZA = E((zZA) => {
    Object.defineProperty(zZA, "__esModule", {
        value: !0
    });
    zZA.defaultEndpointResolver = void 0;
    var MBQ = cp(),
        os1 = O7(),
        RBQ = HZA(),
        OBQ = new os1.EndpointCache({
            size: 50,
            params: ["Endpoint", "Region", "UseDualStack", "UseFIPS"]
        }),
        TBQ = (A, B = {}) => {
            return OBQ.get(A, () => os1.resolveEndpoint(RBQ.ruleSet, {
                endpointParams: A,
                logger: B.logger
            }))
        };
    zZA.defaultEndpointResolver = TBQ;
    os1.customEndpointFunctions.aws = MBQ.awsEndpointFunctions
});