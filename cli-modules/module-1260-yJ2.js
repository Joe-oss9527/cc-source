var yJ2 = E((SJ2) => {
    Object.defineProperty(SJ2, "__esModule", {
        value: !0
    });
    SJ2.defaultEndpointResolver = void 0;
    var jy4 = Rr(),
        YZ0 = O7(),
        yy4 = PJ2(),
        ky4 = new YZ0.EndpointCache({
            size: 50,
            params: ["Endpoint", "Region", "UseDualStack", "UseFIPS"]
        }),
        _y4 = (A, B = {}) => {
            return ky4.get(A, () => YZ0.resolveEndpoint(yy4.ruleSet, {
                endpointParams: A,
                logger: B.logger
            }))
        };
    SJ2.defaultEndpointResolver = _y4;
    YZ0.customEndpointFunctions.aws = jy4.awsEndpointFunctions
});