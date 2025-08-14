var pwA = E((cwA) => {
    Object.defineProperty(cwA, "__esModule", {
        value: !0
    });
    cwA.defaultEndpointResolver = void 0;
    var XUQ = Ri(),
        _e1 = O7(),
        VUQ = dwA(),
        KUQ = new _e1.EndpointCache({
            size: 50,
            params: ["Endpoint", "Region", "UseDualStack", "UseFIPS"]
        }),
        CUQ = (A, B = {}) => {
            return KUQ.get(A, () => _e1.resolveEndpoint(VUQ.ruleSet, {
                endpointParams: A,
                logger: B.logger
            }))
        };
    cwA.defaultEndpointResolver = CUQ;
    _e1.customEndpointFunctions.aws = XUQ.awsEndpointFunctions
});