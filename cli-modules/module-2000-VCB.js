var VCB = E((JCB) => {
    Object.defineProperty(JCB, "__esModule", {
        value: !0
    });
    JCB.defaultEndpointResolver = void 0;
    var tn6 = Ri(),
        pE0 = O7(),
        en6 = WCB(),
        Aa6 = new pE0.EndpointCache({
            size: 50,
            params: ["Endpoint", "Region", "UseDualStack", "UseFIPS"]
        }),
        Ba6 = (A, B = {}) => {
            return Aa6.get(A, () => pE0.resolveEndpoint(en6.ruleSet, {
                endpointParams: A,
                logger: B.logger
            }))
        };
    JCB.defaultEndpointResolver = Ba6;
    pE0.customEndpointFunctions.aws = tn6.awsEndpointFunctions
});