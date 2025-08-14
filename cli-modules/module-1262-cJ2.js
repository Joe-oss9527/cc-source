var cJ2 = E((mJ2) => {
    Object.defineProperty(mJ2, "__esModule", {
        value: !0
    });
    mJ2.getRuntimeConfig = void 0;
    var my4 = Bu(),
        dy4 = my4.__importDefault(pD2()),
        fJ2 = UI(),
        cy4 = XJ2(),
        hJ2 = v81(),
        oL1 = H4(),
        ly4 = mG(),
        gJ2 = h4(),
        Ju = FZ(),
        uJ2 = _3(),
        py4 = dG(),
        iy4 = aD(),
        ny4 = bJ2(),
        ay4 = E6(),
        sy4 = cG(),
        ry4 = E6(),
        oy4 = (A) => {
            ry4.emitWarningIfUnsupportedVersion(process.version);
            let B = sy4.resolveDefaultsModeConfig(A),
                Q = () => B().then(ay4.loadConfigsForDefaultMode),
                Z = ny4.getRuntimeConfig(A);
            fJ2.emitWarningIfUnsupportedVersion(process.version);
            let D = {
                profile: A?.profile,
                logger: Z.logger
            };
            return {
                ...Z,
                ...A,
                runtime: "node",
                defaultsMode: B,
                authSchemePreference: A?.authSchemePreference ?? Ju.loadConfig(fJ2.NODE_AUTH_SCHEME_PREFERENCE_OPTIONS, D),
                bodyLengthChecker: A?.bodyLengthChecker ?? py4.calculateBodyLength,
                credentialDefaultProvider: A?.credentialDefaultProvider ?? cy4.defaultProvider,
                defaultUserAgentProvider: A?.defaultUserAgentProvider ?? hJ2.createDefaultUserAgentProvider({
                    serviceId: Z.serviceId,
                    clientVersion: dy4.default.version
                }),
                maxAttempts: A?.maxAttempts ?? Ju.loadConfig(gJ2.NODE_MAX_ATTEMPT_CONFIG_OPTIONS, A),
                region: A?.region ?? Ju.loadConfig(oL1.NODE_REGION_CONFIG_OPTIONS, {
                    ...oL1.NODE_REGION_CONFIG_FILE_OPTIONS,
                    ...D
                }),
                requestHandler: uJ2.NodeHttpHandler.create(A?.requestHandler ?? Q),
                retryMode: A?.retryMode ?? Ju.loadConfig({
                    ...gJ2.NODE_RETRY_MODE_CONFIG_OPTIONS,
                    default: async () => (await Q()).retryMode || iy4.DEFAULT_RETRY_MODE
                }, A),
                sha256: A?.sha256 ?? ly4.Hash.bind(null, "sha256"),
                streamCollector: A?.streamCollector ?? uJ2.streamCollector,
                useDualstackEndpoint: A?.useDualstackEndpoint ?? Ju.loadConfig(oL1.NODE_USE_DUALSTACK_ENDPOINT_CONFIG_OPTIONS, D),
                useFipsEndpoint: A?.useFipsEndpoint ?? Ju.loadConfig(oL1.NODE_USE_FIPS_ENDPOINT_CONFIG_OPTIONS, D),
                userAgentAppId: A?.userAgentAppId ?? Ju.loadConfig(hJ2.NODE_APP_ID_CONFIG_OPTIONS, D)
            }
        };
    mJ2.getRuntimeConfig = oy4
});