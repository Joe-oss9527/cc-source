var kU2 = E((jU2) => {
    Object.defineProperty(jU2, "__esModule", {
        value: !0
    });
    jU2.defaultEndpointResolver = void 0;
    var $d4 = t81(),
        DG0 = O7(),
        qd4 = SU2(),
        Nd4 = new DG0.EndpointCache({
            size: 50,
            params: ["Endpoint", "Region", "UseDualStack", "UseFIPS"]
        }),
        Ld4 = (A, B = {}) => {
            return Nd4.get(A, () => DG0.resolveEndpoint(qd4.ruleSet, {
                endpointParams: A,
                logger: B.logger
            }))
        };
    jU2.defaultEndpointResolver = Ld4;
    DG0.customEndpointFunctions.aws = $d4.awsEndpointFunctions
});