var G51 = E((CD0) => {
    Object.defineProperty(CD0, "__esModule", {
        value: !0
    });
    CD0.STSClient = CD0.__Client = void 0;
    var zz2 = CM1(),
        vg4 = zM1(),
        bg4 = wM1(),
        Ez2 = D51(),
        fg4 = H4(),
        KD0 = CB(),
        hg4 = hG(),
        gg4 = P6(),
        Uz2 = h4(),
        $z2 = M8();
    Object.defineProperty(CD0, "__Client", {
        enumerable: !0,
        get: function() {
            return $z2.Client
        }
    });
    var wz2 = GD0(),
        ug4 = F51(),
        mg4 = eH2(),
        dg4 = Hz2();
    class qz2 extends $z2.Client {
        config;
        constructor(...[A]) {
            let B = mg4.getRuntimeConfig(A || {});
            super(B);
            this.initConfig = B;
            let Q = ug4.resolveClientEndpointParameters(B),
                Z = Ez2.resolveUserAgentConfig(Q),
                D = Uz2.resolveRetryConfig(Z),
                G = fg4.resolveRegionConfig(D),
                F = zz2.resolveHostHeaderConfig(G),
                I = gg4.resolveEndpointConfig(F),
                Y = wz2.resolveHttpAuthSchemeConfig(I),
                W = dg4.resolveRuntimeExtensions(Y, A?.extensions || []);
            this.config = W, this.middlewareStack.use(Ez2.getUserAgentPlugin(this.config)), this.middlewareStack.use(Uz2.getRetryPlugin(this.config)), this.middlewareStack.use(hg4.getContentLengthPlugin(this.config)), this.middlewareStack.use(zz2.getHostHeaderPlugin(this.config)), this.middlewareStack.use(vg4.getLoggerPlugin(this.config)), this.middlewareStack.use(bg4.getRecursionDetectionPlugin(this.config)), this.middlewareStack.use(KD0.getHttpAuthSchemeEndpointRuleSetPlugin(this.config, {
                httpAuthSchemeParametersProvider: wz2.defaultSTSHttpAuthSchemeParametersProvider,
                identityProviderConfigProvider: async (J) => new KD0.DefaultIdentityProviderConfig({
                    "aws.auth#sigv4": J.credentials
                })
            })), this.middlewareStack.use(KD0.getHttpSigningPlugin(this.config))
        }
        destroy() {
            super.destroy()
        }
    }
    CD0.STSClient = qz2
});