var Q$A = E((A$A) => {
    Object.defineProperty(A$A, "__esModule", {
        value: !0
    });
    A$A.getRuntimeConfig = void 0;
    var NUQ = Oe1(),
        LUQ = NUQ.__importDefault(Te1()),
        MUQ = WI(),
        owA = FQ1(),
        EE1 = H4(),
        RUQ = mG(),
        twA = h4(),
        ai = FZ(),
        ewA = _3(),
        OUQ = dG(),
        TUQ = aD(),
        PUQ = rwA(),
        SUQ = KD(),
        jUQ = cG(),
        yUQ = KD(),
        kUQ = (A) => {
            yUQ.emitWarningIfUnsupportedVersion(process.version);
            let B = jUQ.resolveDefaultsModeConfig(A),
                Q = () => B().then(SUQ.loadConfigsForDefaultMode),
                Z = PUQ.getRuntimeConfig(A);
            MUQ.emitWarningIfUnsupportedVersion(process.version);
            let D = {
                profile: A?.profile
            };
            return {
                ...Z,
                ...A,
                runtime: "node",
                defaultsMode: B,
                bodyLengthChecker: A?.bodyLengthChecker ?? OUQ.calculateBodyLength,
                defaultUserAgentProvider: A?.defaultUserAgentProvider ?? owA.createDefaultUserAgentProvider({
                    serviceId: Z.serviceId,
                    clientVersion: LUQ.default.version
                }),
                maxAttempts: A?.maxAttempts ?? ai.loadConfig(twA.NODE_MAX_ATTEMPT_CONFIG_OPTIONS, A),
                region: A?.region ?? ai.loadConfig(EE1.NODE_REGION_CONFIG_OPTIONS, {
                    ...EE1.NODE_REGION_CONFIG_FILE_OPTIONS,
                    ...D
                }),
                requestHandler: ewA.NodeHttpHandler.create(A?.requestHandler ?? Q),
                retryMode: A?.retryMode ?? ai.loadConfig({
                    ...twA.NODE_RETRY_MODE_CONFIG_OPTIONS,
                    default: async () => (await Q()).retryMode || TUQ.DEFAULT_RETRY_MODE
                }, A),
                sha256: A?.sha256 ?? RUQ.Hash.bind(null, "sha256"),
                streamCollector: A?.streamCollector ?? ewA.streamCollector,
                useDualstackEndpoint: A?.useDualstackEndpoint ?? ai.loadConfig(EE1.NODE_USE_DUALSTACK_ENDPOINT_CONFIG_OPTIONS, D),
                useFipsEndpoint: A?.useFipsEndpoint ?? ai.loadConfig(EE1.NODE_USE_FIPS_ENDPOINT_CONFIG_OPTIONS, D),
                userAgentAppId: A?.userAgentAppId ?? ai.loadConfig(owA.NODE_APP_ID_CONFIG_OPTIONS, D)
            }
        };
    A$A.getRuntimeConfig = kUQ
});