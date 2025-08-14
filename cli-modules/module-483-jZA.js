var jZA = E((PZA) => {
    Object.defineProperty(PZA, "__esModule", {
        value: !0
    });
    PZA.getRuntimeConfig = void 0;
    var vBQ = Eh(),
        bBQ = vBQ.__importDefault(as1()),
        MZA = YI(),
        RZA = S91(),
        LH1 = H4(),
        fBQ = mG(),
        OZA = h4(),
        Th = FZ(),
        TZA = _3(),
        hBQ = dG(),
        gBQ = aD(),
        uBQ = LZA(),
        mBQ = C6(),
        dBQ = cG(),
        cBQ = C6(),
        lBQ = (A) => {
            cBQ.emitWarningIfUnsupportedVersion(process.version);
            let B = dBQ.resolveDefaultsModeConfig(A),
                Q = () => B().then(mBQ.loadConfigsForDefaultMode),
                Z = uBQ.getRuntimeConfig(A);
            MZA.emitWarningIfUnsupportedVersion(process.version);
            let D = {
                profile: A?.profile,
                logger: Z.logger
            };
            return {
                ...Z,
                ...A,
                runtime: "node",
                defaultsMode: B,
                authSchemePreference: A?.authSchemePreference ?? Th.loadConfig(MZA.NODE_AUTH_SCHEME_PREFERENCE_OPTIONS, D),
                bodyLengthChecker: A?.bodyLengthChecker ?? hBQ.calculateBodyLength,
                defaultUserAgentProvider: A?.defaultUserAgentProvider ?? RZA.createDefaultUserAgentProvider({
                    serviceId: Z.serviceId,
                    clientVersion: bBQ.default.version
                }),
                maxAttempts: A?.maxAttempts ?? Th.loadConfig(OZA.NODE_MAX_ATTEMPT_CONFIG_OPTIONS, A),
                region: A?.region ?? Th.loadConfig(LH1.NODE_REGION_CONFIG_OPTIONS, {
                    ...LH1.NODE_REGION_CONFIG_FILE_OPTIONS,
                    ...D
                }),
                requestHandler: TZA.NodeHttpHandler.create(A?.requestHandler ?? Q),
                retryMode: A?.retryMode ?? Th.loadConfig({
                    ...OZA.NODE_RETRY_MODE_CONFIG_OPTIONS,
                    default: async () => (await Q()).retryMode || gBQ.DEFAULT_RETRY_MODE
                }, A),
                sha256: A?.sha256 ?? fBQ.Hash.bind(null, "sha256"),
                streamCollector: A?.streamCollector ?? TZA.streamCollector,
                useDualstackEndpoint: A?.useDualstackEndpoint ?? Th.loadConfig(LH1.NODE_USE_DUALSTACK_ENDPOINT_CONFIG_OPTIONS, D),
                useFipsEndpoint: A?.useFipsEndpoint ?? Th.loadConfig(LH1.NODE_USE_FIPS_ENDPOINT_CONFIG_OPTIONS, D),
                userAgentAppId: A?.userAgentAppId ?? Th.loadConfig(RZA.NODE_APP_ID_CONFIG_OPTIONS, D)
            }
        };
    PZA.getRuntimeConfig = lBQ
});