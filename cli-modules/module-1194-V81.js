var V81 = E((K50) => {
    Object.defineProperty(K50, "__esModule", {
        value: !0
    });
    K50.STSClient = K50.__Client = void 0;
    var M52 = D81(),
        SU4 = G81(),
        jU4 = F81(),
        R52 = ss(),
        yU4 = H4(),
        V50 = CB(),
        kU4 = hG(),
        _U4 = P6(),
        O52 = h4(),
        P52 = m4();
    Object.defineProperty(K50, "__Client", {
        enumerable: !0,
        get: function() {
            return P52.Client
        }
    });
    var T52 = u60(),
        xU4 = gz(),
        vU4 = K52(),
        bU4 = L52();
    class S52 extends P52.Client {
        config;
        constructor(...[A]) {
            let B = vU4.getRuntimeConfig(A || {});
            super(B);
            this.initConfig = B;
            let Q = xU4.resolveClientEndpointParameters(B),
                Z = R52.resolveUserAgentConfig(Q),
                D = O52.resolveRetryConfig(Z),
                G = yU4.resolveRegionConfig(D),
                F = M52.resolveHostHeaderConfig(G),
                I = _U4.resolveEndpointConfig(F),
                Y = T52.resolveHttpAuthSchemeConfig(I),
                W = bU4.resolveRuntimeExtensions(Y, A?.extensions || []);
            this.config = W, this.middlewareStack.use(R52.getUserAgentPlugin(this.config)), this.middlewareStack.use(O52.getRetryPlugin(this.config)), this.middlewareStack.use(kU4.getContentLengthPlugin(this.config)), this.middlewareStack.use(M52.getHostHeaderPlugin(this.config)), this.middlewareStack.use(SU4.getLoggerPlugin(this.config)), this.middlewareStack.use(jU4.getRecursionDetectionPlugin(this.config)), this.middlewareStack.use(V50.getHttpAuthSchemeEndpointRuleSetPlugin(this.config, {
                httpAuthSchemeParametersProvider: T52.defaultSTSHttpAuthSchemeParametersProvider,
                identityProviderConfigProvider: async (J) => new V50.DefaultIdentityProviderConfig({
                    "aws.auth#sigv4": J.credentials
                })
            })), this.middlewareStack.use(V50.getHttpSigningPlugin(this.config))
        }
        destroy() {
            super.destroy()
        }
    }
    K50.STSClient = S52
});