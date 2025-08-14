var PEA = E((OEA) => {
    Object.defineProperty(OEA, "__esModule", {
        value: !0
    });
    OEA.getRuntimeConfig = void 0;
    var JHQ = IzA(),
        XHQ = JHQ.__importDefault(YzA()),
        VHQ = WI(),
        LEA = FQ1(),
        tz1 = H4(),
        KHQ = mG(),
        MEA = h4(),
        gi = FZ(),
        REA = _3(),
        CHQ = dG(),
        HHQ = aD(),
        zHQ = NEA(),
        EHQ = XQ1(),
        UHQ = cG(),
        wHQ = XQ1(),
        $HQ = (A) => {
            wHQ.emitWarningIfUnsupportedVersion(process.version);
            let B = UHQ.resolveDefaultsModeConfig(A),
                Q = () => B().then(EHQ.loadConfigsForDefaultMode),
                Z = zHQ.getRuntimeConfig(A);
            VHQ.emitWarningIfUnsupportedVersion(process.version);
            let D = {
                profile: A?.profile
            };
            return {
                ...Z,
                ...A,
                runtime: "node",
                defaultsMode: B,
                bodyLengthChecker: A?.bodyLengthChecker ?? CHQ.calculateBodyLength,
                defaultUserAgentProvider: A?.defaultUserAgentProvider ?? LEA.createDefaultUserAgentProvider({
                    serviceId: Z.serviceId,
                    clientVersion: XHQ.default.version
                }),
                maxAttempts: A?.maxAttempts ?? gi.loadConfig(MEA.NODE_MAX_ATTEMPT_CONFIG_OPTIONS, A),
                region: A?.region ?? gi.loadConfig(tz1.NODE_REGION_CONFIG_OPTIONS, {
                    ...tz1.NODE_REGION_CONFIG_FILE_OPTIONS,
                    ...D
                }),
                requestHandler: REA.NodeHttpHandler.create(A?.requestHandler ?? Q),
                retryMode: A?.retryMode ?? gi.loadConfig({
                    ...MEA.NODE_RETRY_MODE_CONFIG_OPTIONS,
                    default: async () => (await Q()).retryMode || HHQ.DEFAULT_RETRY_MODE
                }, A),
                sha256: A?.sha256 ?? KHQ.Hash.bind(null, "sha256"),
                streamCollector: A?.streamCollector ?? REA.streamCollector,
                useDualstackEndpoint: A?.useDualstackEndpoint ?? gi.loadConfig(tz1.NODE_USE_DUALSTACK_ENDPOINT_CONFIG_OPTIONS, D),
                useFipsEndpoint: A?.useFipsEndpoint ?? gi.loadConfig(tz1.NODE_USE_FIPS_ENDPOINT_CONFIG_OPTIONS, D),
                userAgentAppId: A?.userAgentAppId ?? gi.loadConfig(LEA.NODE_APP_ID_CONFIG_OPTIONS, D)
            }
        };
    OEA.getRuntimeConfig = $HQ
});