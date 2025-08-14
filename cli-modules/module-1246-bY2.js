var bY2 = E((xY2) => {
    Object.defineProperty(xY2, "__esModule", {
        value: !0
    });
    xY2.defaultEndpointResolver = void 0;
    var iP4 = Rr(),
        H70 = O7(),
        nP4 = _Y2(),
        aP4 = new H70.EndpointCache({
            size: 50,
            params: ["Endpoint", "Region", "UseDualStack", "UseFIPS", "UseGlobalEndpoint"]
        }),
        sP4 = (A, B = {}) => {
            return aP4.get(A, () => H70.resolveEndpoint(nP4.ruleSet, {
                endpointParams: A,
                logger: B.logger
            }))
        };
    xY2.defaultEndpointResolver = sP4;
    H70.customEndpointFunctions.aws = iP4.awsEndpointFunctions
});