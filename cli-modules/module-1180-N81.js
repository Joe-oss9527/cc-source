var N81 = E((w80) => {
    Object.defineProperty(w80, "__esModule", {
        value: !0
    });
    w80.STSClient = w80.__Client = void 0;
    var q62 = D81(),
        pH4 = G81(),
        iH4 = F81(),
        N62 = ss(),
        nH4 = H4(),
        U80 = CB(),
        aH4 = hG(),
        sH4 = P6(),
        L62 = h4(),
        R62 = m4();
    Object.defineProperty(w80, "__Client", {
        enumerable: !0,
        get: function() {
            return R62.Client
        }
    });
    var M62 = V80(),
        rH4 = L81(),
        oH4 = J62(),
        tH4 = $62();
    class O62 extends R62.Client {
        config;
        constructor(...[A]) {
            let B = oH4.getRuntimeConfig(A || {});
            super(B);
            this.initConfig = B;
            let Q = rH4.resolveClientEndpointParameters(B),
                Z = N62.resolveUserAgentConfig(Q),
                D = L62.resolveRetryConfig(Z),
                G = nH4.resolveRegionConfig(D),
                F = q62.resolveHostHeaderConfig(G),
                I = sH4.resolveEndpointConfig(F),
                Y = M62.resolveHttpAuthSchemeConfig(I),
                W = tH4.resolveRuntimeExtensions(Y, A?.extensions || []);
            this.config = W, this.middlewareStack.use(N62.getUserAgentPlugin(this.config)), this.middlewareStack.use(L62.getRetryPlugin(this.config)), this.middlewareStack.use(aH4.getContentLengthPlugin(this.config)), this.middlewareStack.use(q62.getHostHeaderPlugin(this.config)), this.middlewareStack.use(pH4.getLoggerPlugin(this.config)), this.middlewareStack.use(iH4.getRecursionDetectionPlugin(this.config)), this.middlewareStack.use(U80.getHttpAuthSchemeEndpointRuleSetPlugin(this.config, {
                httpAuthSchemeParametersProvider: M62.defaultSTSHttpAuthSchemeParametersProvider,
                identityProviderConfigProvider: async (J) => new U80.DefaultIdentityProviderConfig({
                    "aws.auth#sigv4": J.credentials
                })
            })), this.middlewareStack.use(U80.getHttpSigningPlugin(this.config))
        }
        destroy() {
            super.destroy()
        }
    }
    w80.STSClient = O62
});