var dG2 = E((uG2) => {
    Object.defineProperty(uG2, "__esModule", {
        value: !0
    });
    uG2.defaultEndpointResolver = void 0;
    var vR4 = Rr(),
        s30 = O7(),
        bR4 = gG2(),
        fR4 = new s30.EndpointCache({
            size: 50,
            params: ["Endpoint", "Region", "UseDualStack", "UseFIPS"]
        }),
        hR4 = (A, B = {}) => {
            return fR4.get(A, () => s30.resolveEndpoint(bR4.ruleSet, {
                endpointParams: A,
                logger: B.logger
            }))
        };
    uG2.defaultEndpointResolver = hR4;
    s30.customEndpointFunctions.aws = vR4.awsEndpointFunctions
});