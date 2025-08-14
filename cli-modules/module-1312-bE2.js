var bE2 = E((xE2) => {
    Object.defineProperty(xE2, "__esModule", {
        value: !0
    });
    xE2.getRuntimeConfig = void 0;
    var Nm4 = Au(),
        Lm4 = Nm4.__importDefault(DE2()),
        jE2 = vV(),
        yE2 = hM1(),
        nM1 = H4(),
        Mm4 = mG(),
        kE2 = h4(),
        zu = FZ(),
        _E2 = _3(),
        Rm4 = dG(),
        Om4 = aD(),
        Tm4 = SE2(),
        Pm4 = M8(),
        Sm4 = cG(),
        jm4 = M8(),
        ym4 = (A) => {
            jm4.emitWarningIfUnsupportedVersion(process.version);
            let B = Sm4.resolveDefaultsModeConfig(A),
                Q = () => B().then(Pm4.loadConfigsForDefaultMode),
                Z = Tm4.getRuntimeConfig(A);
            jE2.emitWarningIfUnsupportedVersion(process.version);
            let D = {
                profile: A?.profile,
                logger: Z.logger
            };
            return {
                ...Z,
                ...A,
                runtime: "node",
                defaultsMode: B,
                authSchemePreference: A?.authSchemePreference ?? zu.loadConfig(jE2.NODE_AUTH_SCHEME_PREFERENCE_OPTIONS, D),
                bodyLengthChecker: A?.bodyLengthChecker ?? Rm4.calculateBodyLength,
                defaultUserAgentProvider: A?.defaultUserAgentProvider ?? yE2.createDefaultUserAgentProvider({
                    serviceId: Z.serviceId,
                    clientVersion: Lm4.default.version
                }),
                maxAttempts: A?.maxAttempts ?? zu.loadConfig(kE2.NODE_MAX_ATTEMPT_CONFIG_OPTIONS, A),
                region: A?.region ?? zu.loadConfig(nM1.NODE_REGION_CONFIG_OPTIONS, {
                    ...nM1.NODE_REGION_CONFIG_FILE_OPTIONS,
                    ...D
                }),
                requestHandler: _E2.NodeHttpHandler.create(A?.requestHandler ?? Q),
                retryMode: A?.retryMode ?? zu.loadConfig({
                    ...kE2.NODE_RETRY_MODE_CONFIG_OPTIONS,
                    default: async () => (await Q()).retryMode || Om4.DEFAULT_RETRY_MODE
                }, A),
                sha256: A?.sha256 ?? Mm4.Hash.bind(null, "sha256"),
                streamCollector: A?.streamCollector ?? _E2.streamCollector,
                useDualstackEndpoint: A?.useDualstackEndpoint ?? zu.loadConfig(nM1.NODE_USE_DUALSTACK_ENDPOINT_CONFIG_OPTIONS, D),
                useFipsEndpoint: A?.useFipsEndpoint ?? zu.loadConfig(nM1.NODE_USE_FIPS_ENDPOINT_CONFIG_OPTIONS, D),
                userAgentAppId: A?.userAgentAppId ?? zu.loadConfig(yE2.NODE_APP_ID_CONFIG_OPTIONS, D)
            }
        };
    xE2.getRuntimeConfig = ym4
});