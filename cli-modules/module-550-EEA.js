var EEA = E((HEA) => {
    Object.defineProperty(HEA, "__esModule", {
        value: !0
    });
    HEA.defaultEndpointResolver = void 0;
    var eCQ = Ri(),
        Ie1 = O7(),
        AHQ = CEA(),
        BHQ = new Ie1.EndpointCache({
            size: 50,
            params: ["Endpoint", "Region", "UseDualStack", "UseFIPS"]
        }),
        QHQ = (A, B = {}) => {
            return BHQ.get(A, () => Ie1.resolveEndpoint(AHQ.ruleSet, {
                endpointParams: A,
                logger: B.logger
            }))
        };
    HEA.defaultEndpointResolver = QHQ;
    Ie1.customEndpointFunctions.aws = eCQ.awsEndpointFunctions
});