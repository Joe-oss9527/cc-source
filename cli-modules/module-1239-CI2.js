var CI2 = E((VI2) => {
    Object.defineProperty(VI2, "__esModule", {
        value: !0
    });
    VI2.getRuntimeConfig = void 0;
    var KT4 = Bu(),
        CT4 = KT4.__importDefault(A70()),
        YI2 = UI(),
        WI2 = v81(),
        mL1 = H4(),
        HT4 = mG(),
        JI2 = h4(),
        Fu = FZ(),
        XI2 = _3(),
        zT4 = dG(),
        ET4 = aD(),
        UT4 = II2(),
        wT4 = E6(),
        $T4 = cG(),
        qT4 = E6(),
        NT4 = (A) => {
            qT4.emitWarningIfUnsupportedVersion(process.version);
            let B = $T4.resolveDefaultsModeConfig(A),
                Q = () => B().then(wT4.loadConfigsForDefaultMode),
                Z = UT4.getRuntimeConfig(A);
            YI2.emitWarningIfUnsupportedVersion(process.version);
            let D = {
                profile: A?.profile,
                logger: Z.logger
            };
            return {
                ...Z,
                ...A,
                runtime: "node",
                defaultsMode: B,
                authSchemePreference: A?.authSchemePreference ?? Fu.loadConfig(YI2.NODE_AUTH_SCHEME_PREFERENCE_OPTIONS, D),
                bodyLengthChecker: A?.bodyLengthChecker ?? zT4.calculateBodyLength,
                defaultUserAgentProvider: A?.defaultUserAgentProvider ?? WI2.createDefaultUserAgentProvider({
                    serviceId: Z.serviceId,
                    clientVersion: CT4.default.version
                }),
                maxAttempts: A?.maxAttempts ?? Fu.loadConfig(JI2.NODE_MAX_ATTEMPT_CONFIG_OPTIONS, A),
                region: A?.region ?? Fu.loadConfig(mL1.NODE_REGION_CONFIG_OPTIONS, {
                    ...mL1.NODE_REGION_CONFIG_FILE_OPTIONS,
                    ...D
                }),
                requestHandler: XI2.NodeHttpHandler.create(A?.requestHandler ?? Q),
                retryMode: A?.retryMode ?? Fu.loadConfig({
                    ...JI2.NODE_RETRY_MODE_CONFIG_OPTIONS,
                    default: async () => (await Q()).retryMode || ET4.DEFAULT_RETRY_MODE
                }, A),
                sha256: A?.sha256 ?? HT4.Hash.bind(null, "sha256"),
                streamCollector: A?.streamCollector ?? XI2.streamCollector,
                useDualstackEndpoint: A?.useDualstackEndpoint ?? Fu.loadConfig(mL1.NODE_USE_DUALSTACK_ENDPOINT_CONFIG_OPTIONS, D),
                useFipsEndpoint: A?.useFipsEndpoint ?? Fu.loadConfig(mL1.NODE_USE_FIPS_ENDPOINT_CONFIG_OPTIONS, D),
                userAgentAppId: A?.userAgentAppId ?? Fu.loadConfig(WI2.NODE_APP_ID_CONFIG_OPTIONS, D)
            }
        };
    VI2.getRuntimeConfig = NT4
});