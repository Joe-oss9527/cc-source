var oDA = E((sDA) => {
    Object.defineProperty(sDA, "__esModule", {
        value: !0
    });
    sDA.defaultEndpointResolver = void 0;
    var CQQ = cp(),
        Jr1 = O7(),
        HQQ = aDA(),
        zQQ = new Jr1.EndpointCache({
            size: 50,
            params: ["Endpoint", "Region", "UseDualStack", "UseFIPS", "UseGlobalEndpoint"]
        }),
        EQQ = (A, B = {}) => {
            return zQQ.get(A, () => Jr1.resolveEndpoint(HQQ.ruleSet, {
                endpointParams: A,
                logger: B.logger
            }))
        };
    sDA.defaultEndpointResolver = EQQ;
    Jr1.customEndpointFunctions.aws = CQQ.awsEndpointFunctions
});