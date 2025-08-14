var QI2 = E((AI2) => {
    Object.defineProperty(AI2, "__esModule", {
        value: !0
    });
    AI2.defaultEndpointResolver = void 0;
    var QT4 = Rr(),
        Z70 = O7(),
        ZT4 = eF2(),
        DT4 = new Z70.EndpointCache({
            size: 50,
            params: ["Endpoint", "Region", "UseDualStack", "UseFIPS"]
        }),
        GT4 = (A, B = {}) => {
            return DT4.get(A, () => Z70.resolveEndpoint(ZT4.ruleSet, {
                endpointParams: A,
                logger: B.logger
            }))
        };
    AI2.defaultEndpointResolver = GT4;
    Z70.customEndpointFunctions.aws = QT4.awsEndpointFunctions
});