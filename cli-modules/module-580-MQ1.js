var MQ1 = E((ne1) => {
    Object.defineProperty(ne1, "__esModule", {
        value: !0
    });
    ne1.STSClient = ne1.__Client = void 0;
    var tqA = r91(),
        f$Q = o91(),
        h$Q = t91(),
        eqA = yi(),
        g$Q = H4(),
        ie1 = CB(),
        u$Q = hG(),
        m$Q = P6(),
        ANA = h4(),
        QNA = KD();
    Object.defineProperty(ne1, "__Client", {
        enumerable: !0,
        get: function() {
            return QNA.Client
        }
    });
    var BNA = me1(),
        d$Q = RQ1(),
        c$Q = mqA(),
        l$Q = oqA();
    class ZNA extends QNA.Client {
        config;
        constructor(...[A]) {
            let B = c$Q.getRuntimeConfig(A || {});
            super(B);
            this.initConfig = B;
            let Q = d$Q.resolveClientEndpointParameters(B),
                Z = eqA.resolveUserAgentConfig(Q),
                D = ANA.resolveRetryConfig(Z),
                G = g$Q.resolveRegionConfig(D),
                F = tqA.resolveHostHeaderConfig(G),
                I = m$Q.resolveEndpointConfig(F),
                Y = BNA.resolveHttpAuthSchemeConfig(I),
                W = l$Q.resolveRuntimeExtensions(Y, A?.extensions || []);
            this.config = W, this.middlewareStack.use(eqA.getUserAgentPlugin(this.config)), this.middlewareStack.use(ANA.getRetryPlugin(this.config)), this.middlewareStack.use(u$Q.getContentLengthPlugin(this.config)), this.middlewareStack.use(tqA.getHostHeaderPlugin(this.config)), this.middlewareStack.use(f$Q.getLoggerPlugin(this.config)), this.middlewareStack.use(h$Q.getRecursionDetectionPlugin(this.config)), this.middlewareStack.use(ie1.getHttpAuthSchemeEndpointRuleSetPlugin(this.config, {
                httpAuthSchemeParametersProvider: BNA.defaultSTSHttpAuthSchemeParametersProvider,
                identityProviderConfigProvider: async (J) => new ie1.DefaultIdentityProviderConfig({
                    "aws.auth#sigv4": J.credentials
                })
            })), this.middlewareStack.use(ie1.getHttpSigningPlugin(this.config))
        }
        destroy() {
            super.destroy()
        }
    }
    ne1.STSClient = ZNA
});