var dH2 = E((uH2) => {
    Object.defineProperty(uH2, "__esModule", {
        value: !0
    });
    uH2.defaultEndpointResolver = void 0;
    var th4 = t81(),
        XD0 = O7(),
        eh4 = gH2(),
        Ag4 = new XD0.EndpointCache({
            size: 50,
            params: ["Endpoint", "Region", "UseDualStack", "UseFIPS", "UseGlobalEndpoint"]
        }),
        Bg4 = (A, B = {}) => {
            return Ag4.get(A, () => XD0.resolveEndpoint(eh4.ruleSet, {
                endpointParams: A,
                logger: B.logger
            }))
        };
    uH2.defaultEndpointResolver = Bg4;
    XD0.customEndpointFunctions.aws = th4.awsEndpointFunctions
});