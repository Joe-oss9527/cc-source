var SqA = E((TqA) => {
    Object.defineProperty(TqA, "__esModule", {
        value: !0
    });
    TqA.defaultEndpointResolver = void 0;
    var X$Q = Ri(),
        pe1 = O7(),
        V$Q = OqA(),
        K$Q = new pe1.EndpointCache({
            size: 50,
            params: ["Endpoint", "Region", "UseDualStack", "UseFIPS", "UseGlobalEndpoint"]
        }),
        C$Q = (A, B = {}) => {
            return K$Q.get(A, () => pe1.resolveEndpoint(V$Q.ruleSet, {
                endpointParams: A,
                logger: B.logger
            }))
        };
    TqA.defaultEndpointResolver = C$Q;
    pe1.customEndpointFunctions.aws = X$Q.awsEndpointFunctions
});