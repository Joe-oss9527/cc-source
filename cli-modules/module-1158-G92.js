var G92 = E((Z92) => {
    Object.defineProperty(Z92, "__esModule", {
        value: !0
    });
    Z92.defaultEndpointResolver = void 0;
    var YV4 = cs(),
        r60 = O7(),
        WV4 = Q92(),
        JV4 = new r60.EndpointCache({
            size: 50,
            params: ["Endpoint", "Region", "UseDualStack", "UseFIPS"]
        }),
        XV4 = (A, B = {}) => {
            return JV4.get(A, () => r60.resolveEndpoint(WV4.ruleSet, {
                endpointParams: A,
                logger: B.logger
            }))
        };
    Z92.defaultEndpointResolver = XV4;
    r60.customEndpointFunctions.aws = YV4.awsEndpointFunctions
});