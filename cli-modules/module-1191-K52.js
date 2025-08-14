var K52 = E((X52) => {
    Object.defineProperty(X52, "__esModule", {
        value: !0
    });
    X52.getRuntimeConfig = void 0;
    var CU4 = cg(),
        HU4 = CU4.__importDefault(YB2()),
        X50 = HI(),
        I52 = P82(),
        Y52 = K81(),
        pN1 = H4(),
        zU4 = CB(),
        EU4 = mG(),
        W52 = h4(),
        tg = FZ(),
        J52 = _3(),
        UU4 = dG(),
        wU4 = aD(),
        $U4 = F52(),
        qU4 = m4(),
        NU4 = cG(),
        LU4 = m4(),
        MU4 = (A) => {
            LU4.emitWarningIfUnsupportedVersion(process.version);
            let B = NU4.resolveDefaultsModeConfig(A),
                Q = () => B().then(qU4.loadConfigsForDefaultMode),
                Z = $U4.getRuntimeConfig(A);
            X50.emitWarningIfUnsupportedVersion(process.version);
            let D = {
                profile: A?.profile,
                logger: Z.logger
            };
            return {
                ...Z,
                ...A,
                runtime: "node",
                defaultsMode: B,
                authSchemePreference: A?.authSchemePreference ?? tg.loadConfig(X50.NODE_AUTH_SCHEME_PREFERENCE_OPTIONS, D),
                bodyLengthChecker: A?.bodyLengthChecker ?? UU4.calculateBodyLength,
                credentialDefaultProvider: A?.credentialDefaultProvider ?? I52.defaultProvider,
                defaultUserAgentProvider: A?.defaultUserAgentProvider ?? Y52.createDefaultUserAgentProvider({
                    serviceId: Z.serviceId,
                    clientVersion: HU4.default.version
                }),
                httpAuthSchemes: A?.httpAuthSchemes ?? [{
                    schemeId: "aws.auth#sigv4",
                    identityProvider: (G) => G.getIdentityProvider("aws.auth#sigv4") || (async (F) => await I52.defaultProvider(F?.__config || {})()),
                    signer: new X50.AwsSdkSigV4Signer
                }, {
                    schemeId: "smithy.api#noAuth",
                    identityProvider: (G) => G.getIdentityProvider("smithy.api#noAuth") || (async () => ({})),
                    signer: new zU4.NoAuthSigner
                }],
                maxAttempts: A?.maxAttempts ?? tg.loadConfig(W52.NODE_MAX_ATTEMPT_CONFIG_OPTIONS, A),
                region: A?.region ?? tg.loadConfig(pN1.NODE_REGION_CONFIG_OPTIONS, {
                    ...pN1.NODE_REGION_CONFIG_FILE_OPTIONS,
                    ...D
                }),
                requestHandler: J52.NodeHttpHandler.create(A?.requestHandler ?? Q),
                retryMode: A?.retryMode ?? tg.loadConfig({
                    ...W52.NODE_RETRY_MODE_CONFIG_OPTIONS,
                    default: async () => (await Q()).retryMode || wU4.DEFAULT_RETRY_MODE
                }, A),
                sha256: A?.sha256 ?? EU4.Hash.bind(null, "sha256"),
                streamCollector: A?.streamCollector ?? J52.streamCollector,
                useDualstackEndpoint: A?.useDualstackEndpoint ?? tg.loadConfig(pN1.NODE_USE_DUALSTACK_ENDPOINT_CONFIG_OPTIONS, D),
                useFipsEndpoint: A?.useFipsEndpoint ?? tg.loadConfig(pN1.NODE_USE_FIPS_ENDPOINT_CONFIG_OPTIONS, D),
                userAgentAppId: A?.userAgentAppId ?? tg.loadConfig(Y52.NODE_APP_ID_CONFIG_OPTIONS, D)
            }
        };
    X52.getRuntimeConfig = MU4
});