var e42 = E((o42) => {
    Object.defineProperty(o42, "__esModule", {
        value: !0
    });
    o42.defaultEndpointResolver = void 0;
    var wH4 = cs(),
        z80 = O7(),
        $H4 = r42(),
        qH4 = new z80.EndpointCache({
            size: 50,
            params: ["Endpoint", "Region", "UseDualStack", "UseFIPS", "UseGlobalEndpoint"]
        }),
        NH4 = (A, B = {}) => {
            return qH4.get(A, () => z80.resolveEndpoint($H4.ruleSet, {
                endpointParams: A,
                logger: B.logger
            }))
        };
    o42.defaultEndpointResolver = NH4;
    z80.customEndpointFunctions.aws = wH4.awsEndpointFunctions
});