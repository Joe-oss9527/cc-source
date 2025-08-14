var yQ2 = E((SQ2) => {
    Object.defineProperty(SQ2, "__esModule", {
        value: !0
    });
    SQ2.getRuntimeConfig = void 0;
    var uK4 = cg(),
        mK4 = uK4.__importDefault(B80()),
        RQ2 = HI(),
        OQ2 = K81(),
        vN1 = H4(),
        dK4 = mG(),
        TQ2 = h4(),
        ag = FZ(),
        PQ2 = _3(),
        cK4 = dG(),
        lK4 = aD(),
        pK4 = MQ2(),
        iK4 = m4(),
        nK4 = cG(),
        aK4 = m4(),
        sK4 = (A) => {
            aK4.emitWarningIfUnsupportedVersion(process.version);
            let B = nK4.resolveDefaultsModeConfig(A),
                Q = () => B().then(iK4.loadConfigsForDefaultMode),
                Z = pK4.getRuntimeConfig(A);
            RQ2.emitWarningIfUnsupportedVersion(process.version);
            let D = {
                profile: A?.profile,
                logger: Z.logger
            };
            return {
                ...Z,
                ...A,
                runtime: "node",
                defaultsMode: B,
                authSchemePreference: A?.authSchemePreference ?? ag.loadConfig(RQ2.NODE_AUTH_SCHEME_PREFERENCE_OPTIONS, D),
                bodyLengthChecker: A?.bodyLengthChecker ?? cK4.calculateBodyLength,
                defaultUserAgentProvider: A?.defaultUserAgentProvider ?? OQ2.createDefaultUserAgentProvider({
                    serviceId: Z.serviceId,
                    clientVersion: mK4.default.version
                }),
                maxAttempts: A?.maxAttempts ?? ag.loadConfig(TQ2.NODE_MAX_ATTEMPT_CONFIG_OPTIONS, A),
                region: A?.region ?? ag.loadConfig(vN1.NODE_REGION_CONFIG_OPTIONS, {
                    ...vN1.NODE_REGION_CONFIG_FILE_OPTIONS,
                    ...D
                }),
                requestHandler: PQ2.NodeHttpHandler.create(A?.requestHandler ?? Q),
                retryMode: A?.retryMode ?? ag.loadConfig({
                    ...TQ2.NODE_RETRY_MODE_CONFIG_OPTIONS,
                    default: async () => (await Q()).retryMode || lK4.DEFAULT_RETRY_MODE
                }, A),
                sha256: A?.sha256 ?? dK4.Hash.bind(null, "sha256"),
                streamCollector: A?.streamCollector ?? PQ2.streamCollector,
                useDualstackEndpoint: A?.useDualstackEndpoint ?? ag.loadConfig(vN1.NODE_USE_DUALSTACK_ENDPOINT_CONFIG_OPTIONS, D),
                useFipsEndpoint: A?.useFipsEndpoint ?? ag.loadConfig(vN1.NODE_USE_FIPS_ENDPOINT_CONFIG_OPTIONS, D),
                userAgentAppId: A?.userAgentAppId ?? ag.loadConfig(OQ2.NODE_APP_ID_CONFIG_OPTIONS, D)
            }
        };
    SQ2.getRuntimeConfig = sK4
});