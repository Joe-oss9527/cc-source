var lU2 = E((dU2) => {
    Object.defineProperty(dU2, "__esModule", {
        value: !0
    });
    dU2.getRuntimeConfig = void 0;
    var yd4 = Au(),
        kd4 = yd4.__importDefault(FD0()),
        hU2 = vV(),
        gU2 = hM1(),
        BR1 = H4(),
        _d4 = mG(),
        uU2 = h4(),
        Eu = FZ(),
        mU2 = _3(),
        xd4 = dG(),
        vd4 = aD(),
        bd4 = fU2(),
        fd4 = M8(),
        hd4 = cG(),
        gd4 = M8(),
        ud4 = (A) => {
            gd4.emitWarningIfUnsupportedVersion(process.version);
            let B = hd4.resolveDefaultsModeConfig(A),
                Q = () => B().then(fd4.loadConfigsForDefaultMode),
                Z = bd4.getRuntimeConfig(A);
            hU2.emitWarningIfUnsupportedVersion(process.version);
            let D = {
                profile: A?.profile,
                logger: Z.logger
            };
            return {
                ...Z,
                ...A,
                runtime: "node",
                defaultsMode: B,
                authSchemePreference: A?.authSchemePreference ?? Eu.loadConfig(hU2.NODE_AUTH_SCHEME_PREFERENCE_OPTIONS, D),
                bodyLengthChecker: A?.bodyLengthChecker ?? xd4.calculateBodyLength,
                defaultUserAgentProvider: A?.defaultUserAgentProvider ?? gU2.createDefaultUserAgentProvider({
                    serviceId: Z.serviceId,
                    clientVersion: kd4.default.version
                }),
                maxAttempts: A?.maxAttempts ?? Eu.loadConfig(uU2.NODE_MAX_ATTEMPT_CONFIG_OPTIONS, A),
                region: A?.region ?? Eu.loadConfig(BR1.NODE_REGION_CONFIG_OPTIONS, {
                    ...BR1.NODE_REGION_CONFIG_FILE_OPTIONS,
                    ...D
                }),
                requestHandler: mU2.NodeHttpHandler.create(A?.requestHandler ?? Q),
                retryMode: A?.retryMode ?? Eu.loadConfig({
                    ...uU2.NODE_RETRY_MODE_CONFIG_OPTIONS,
                    default: async () => (await Q()).retryMode || vd4.DEFAULT_RETRY_MODE
                }, A),
                sha256: A?.sha256 ?? _d4.Hash.bind(null, "sha256"),
                streamCollector: A?.streamCollector ?? mU2.streamCollector,
                useDualstackEndpoint: A?.useDualstackEndpoint ?? Eu.loadConfig(BR1.NODE_USE_DUALSTACK_ENDPOINT_CONFIG_OPTIONS, D),
                useFipsEndpoint: A?.useFipsEndpoint ?? Eu.loadConfig(BR1.NODE_USE_FIPS_ENDPOINT_CONFIG_OPTIONS, D),
                userAgentAppId: A?.userAgentAppId ?? Eu.loadConfig(gU2.NODE_APP_ID_CONFIG_OPTIONS, D)
            }
        };
    dU2.getRuntimeConfig = ud4
});