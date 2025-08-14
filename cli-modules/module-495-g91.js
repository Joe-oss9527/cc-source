var g91 = E((Kr1) => {
    Object.defineProperty(Kr1, "__esModule", {
        value: !0
    });
    Kr1.STSClient = Kr1.__Client = void 0;
    var wGA = A91(),
        uQQ = B91(),
        mQQ = Q91(),
        $GA = sp(),
        dQQ = H4(),
        Vr1 = CB(),
        cQQ = hG(),
        lQQ = P6(),
        qGA = h4(),
        LGA = C6();
    Object.defineProperty(Kr1, "__Client", {
        enumerable: !0,
        get: function() {
            return LGA.Client
        }
    });
    var NGA = Fr1(),
        pQQ = u91(),
        iQQ = YGA(),
        nQQ = UGA();
    class MGA extends LGA.Client {
        config;
        constructor(...[A]) {
            let B = iQQ.getRuntimeConfig(A || {});
            super(B);
            this.initConfig = B;
            let Q = pQQ.resolveClientEndpointParameters(B),
                Z = $GA.resolveUserAgentConfig(Q),
                D = qGA.resolveRetryConfig(Z),
                G = dQQ.resolveRegionConfig(D),
                F = wGA.resolveHostHeaderConfig(G),
                I = lQQ.resolveEndpointConfig(F),
                Y = NGA.resolveHttpAuthSchemeConfig(I),
                W = nQQ.resolveRuntimeExtensions(Y, A?.extensions || []);
            this.config = W, this.middlewareStack.use($GA.getUserAgentPlugin(this.config)), this.middlewareStack.use(qGA.getRetryPlugin(this.config)), this.middlewareStack.use(cQQ.getContentLengthPlugin(this.config)), this.middlewareStack.use(wGA.getHostHeaderPlugin(this.config)), this.middlewareStack.use(uQQ.getLoggerPlugin(this.config)), this.middlewareStack.use(mQQ.getRecursionDetectionPlugin(this.config)), this.middlewareStack.use(Vr1.getHttpAuthSchemeEndpointRuleSetPlugin(this.config, {
                httpAuthSchemeParametersProvider: NGA.defaultSTSHttpAuthSchemeParametersProvider,
                identityProviderConfigProvider: async (J) => new Vr1.DefaultIdentityProviderConfig({
                    "aws.auth#sigv4": J.credentials
                })
            })), this.middlewareStack.use(Vr1.getHttpSigningPlugin(this.config))
        }
        destroy() {
            super.destroy()
        }
    }
    Kr1.STSClient = MGA
});