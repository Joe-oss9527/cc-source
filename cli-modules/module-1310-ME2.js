var ME2 = E((NE2) => {
    Object.defineProperty(NE2, "__esModule", {
        value: !0
    });
    NE2.defaultEndpointResolver = void 0;
    var Xm4 = t81(),
        oD0 = O7(),
        Vm4 = qE2(),
        Km4 = new oD0.EndpointCache({
            size: 50,
            params: ["Endpoint", "Region", "UseDualStack", "UseFIPS"]
        }),
        Cm4 = (A, B = {}) => {
            return Km4.get(A, () => oD0.resolveEndpoint(Vm4.ruleSet, {
                endpointParams: A,
                logger: B.logger
            }))
        };
    NE2.defaultEndpointResolver = Cm4;
    oD0.customEndpointFunctions.aws = Xm4.awsEndpointFunctions
});