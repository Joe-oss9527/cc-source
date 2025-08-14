var l81 = E((U70) => {
    Object.defineProperty(U70, "__esModule", {
        value: !0
    });
    U70.STSClient = U70.__Client = void 0;
    var DW2 = T81(),
        US4 = P81(),
        wS4 = S81(),
        GW2 = yr(),
        $S4 = H4(),
        E70 = CB(),
        qS4 = hG(),
        NS4 = P6(),
        FW2 = h4(),
        YW2 = E6();
    Object.defineProperty(U70, "__Client", {
        enumerable: !0,
        get: function() {
            return YW2.Client
        }
    });
    var IW2 = X70(),
        LS4 = p81(),
        MS4 = nY2(),
        RS4 = ZW2();
    class WW2 extends YW2.Client {
        config;
        constructor(...[A]) {
            let B = MS4.getRuntimeConfig(A || {});
            super(B);
            this.initConfig = B;
            let Q = LS4.resolveClientEndpointParameters(B),
                Z = GW2.resolveUserAgentConfig(Q),
                D = FW2.resolveRetryConfig(Z),
                G = $S4.resolveRegionConfig(D),
                F = DW2.resolveHostHeaderConfig(G),
                I = NS4.resolveEndpointConfig(F),
                Y = IW2.resolveHttpAuthSchemeConfig(I),
                W = RS4.resolveRuntimeExtensions(Y, A?.extensions || []);
            this.config = W, this.middlewareStack.use(GW2.getUserAgentPlugin(this.config)), this.middlewareStack.use(FW2.getRetryPlugin(this.config)), this.middlewareStack.use(qS4.getContentLengthPlugin(this.config)), this.middlewareStack.use(DW2.getHostHeaderPlugin(this.config)), this.middlewareStack.use(US4.getLoggerPlugin(this.config)), this.middlewareStack.use(wS4.getRecursionDetectionPlugin(this.config)), this.middlewareStack.use(E70.getHttpAuthSchemeEndpointRuleSetPlugin(this.config, {
                httpAuthSchemeParametersProvider: IW2.defaultSTSHttpAuthSchemeParametersProvider,
                identityProviderConfigProvider: async (J) => new E70.DefaultIdentityProviderConfig({
                    "aws.auth#sigv4": J.credentials
                })
            })), this.middlewareStack.use(E70.getHttpSigningPlugin(this.config))
        }
        destroy() {
            super.destroy()
        }
    }
    U70.STSClient = WW2
});