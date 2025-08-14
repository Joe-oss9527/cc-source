var wQ2 = E((EQ2) => {
    Object.defineProperty(EQ2, "__esModule", {
        value: !0
    });
    EQ2.defaultEndpointResolver = void 0;
    var SK4 = cs(),
        D80 = O7(),
        jK4 = zQ2(),
        yK4 = new D80.EndpointCache({
            size: 50,
            params: ["Endpoint", "Region", "UseDualStack", "UseFIPS"]
        }),
        kK4 = (A, B = {}) => {
            return yK4.get(A, () => D80.resolveEndpoint(jK4.ruleSet, {
                endpointParams: A,
                logger: B.logger
            }))
        };
    EQ2.defaultEndpointResolver = kK4;
    D80.customEndpointFunctions.aws = SK4.awsEndpointFunctions
});