var E92 = E((H92) => {
    Object.defineProperty(H92, "__esModule", {
        value: !0
    });
    H92.getRuntimeConfig = void 0;
    var wV4 = cg(),
        $V4 = wV4.__importDefault(kB2()),
        X92 = HI(),
        V92 = K81(),
        ON1 = H4(),
        qV4 = mG(),
        K92 = h4(),
        ng = FZ(),
        C92 = _3(),
        NV4 = dG(),
        LV4 = aD(),
        MV4 = J92(),
        RV4 = m4(),
        OV4 = cG(),
        TV4 = m4(),
        PV4 = (A) => {
            TV4.emitWarningIfUnsupportedVersion(process.version);
            let B = OV4.resolveDefaultsModeConfig(A),
                Q = () => B().then(RV4.loadConfigsForDefaultMode),
                Z = MV4.getRuntimeConfig(A);
            X92.emitWarningIfUnsupportedVersion(process.version);
            let D = {
                profile: A?.profile,
                logger: Z.logger
            };
            return {
                ...Z,
                ...A,
                runtime: "node",
                defaultsMode: B,
                authSchemePreference: A?.authSchemePreference ?? ng.loadConfig(X92.NODE_AUTH_SCHEME_PREFERENCE_OPTIONS, D),
                bodyLengthChecker: A?.bodyLengthChecker ?? NV4.calculateBodyLength,
                defaultUserAgentProvider: A?.defaultUserAgentProvider ?? V92.createDefaultUserAgentProvider({
                    serviceId: Z.serviceId,
                    clientVersion: $V4.default.version
                }),
                maxAttempts: A?.maxAttempts ?? ng.loadConfig(K92.NODE_MAX_ATTEMPT_CONFIG_OPTIONS, A),
                region: A?.region ?? ng.loadConfig(ON1.NODE_REGION_CONFIG_OPTIONS, {
                    ...ON1.NODE_REGION_CONFIG_FILE_OPTIONS,
                    ...D
                }),
                requestHandler: C92.NodeHttpHandler.create(A?.requestHandler ?? Q),
                retryMode: A?.retryMode ?? ng.loadConfig({
                    ...K92.NODE_RETRY_MODE_CONFIG_OPTIONS,
                    default: async () => (await Q()).retryMode || LV4.DEFAULT_RETRY_MODE
                }, A),
                sha256: A?.sha256 ?? qV4.Hash.bind(null, "sha256"),
                streamCollector: A?.streamCollector ?? C92.streamCollector,
                useDualstackEndpoint: A?.useDualstackEndpoint ?? ng.loadConfig(ON1.NODE_USE_DUALSTACK_ENDPOINT_CONFIG_OPTIONS, D),
                useFipsEndpoint: A?.useFipsEndpoint ?? ng.loadConfig(ON1.NODE_USE_FIPS_ENDPOINT_CONFIG_OPTIONS, D),
                userAgentAppId: A?.userAgentAppId ?? ng.loadConfig(V92.NODE_APP_ID_CONFIG_OPTIONS, D)
            }
        };
    H92.getRuntimeConfig = PV4
});