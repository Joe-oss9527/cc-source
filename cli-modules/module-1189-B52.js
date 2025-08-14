var B52 = E((e82) => {
    Object.defineProperty(e82, "__esModule", {
        value: !0
    });
    e82.defaultEndpointResolver = void 0;
    var ZU4 = cs(),
        J50 = O7(),
        DU4 = t82(),
        GU4 = new J50.EndpointCache({
            size: 50,
            params: ["Endpoint", "Region", "UseDualStack", "UseFIPS", "UseGlobalEndpoint"]
        }),
        FU4 = (A, B = {}) => {
            return GU4.get(A, () => J50.resolveEndpoint(DU4.ruleSet, {
                endpointParams: A,
                logger: B.logger
            }))
        };
    e82.defaultEndpointResolver = FU4;
    J50.customEndpointFunctions.aws = ZU4.awsEndpointFunctions
});