var pFA = E((cFA) => {
    Object.defineProperty(cFA, "__esModule", {
        value: !0
    });
    cFA.defaultEndpointResolver = void 0;
    var t6Q = cp(),
        Qo1 = O7(),
        e6Q = dFA(),
        A8Q = new Qo1.EndpointCache({
            size: 50,
            params: ["Endpoint", "Region", "UseDualStack", "UseFIPS"]
        }),
        B8Q = (A, B = {}) => {
            return A8Q.get(A, () => Qo1.resolveEndpoint(e6Q.ruleSet, {
                endpointParams: A,
                logger: B.logger
            }))
        };
    cFA.defaultEndpointResolver = B8Q;
    Qo1.customEndpointFunctions.aws = t6Q.awsEndpointFunctions
});