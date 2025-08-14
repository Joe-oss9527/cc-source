var AF2 = E((tG2) => {
    Object.defineProperty(tG2, "__esModule", {
        value: !0
    });
    tG2.getRuntimeConfig = void 0;
    var iR4 = Bu(),
        nR4 = iR4.__importDefault(HG2()),
        aG2 = UI(),
        sG2 = v81(),
        kL1 = H4(),
        aR4 = mG(),
        rG2 = h4(),
        Gu = FZ(),
        oG2 = _3(),
        sR4 = dG(),
        rR4 = aD(),
        oR4 = nG2(),
        tR4 = E6(),
        eR4 = cG(),
        AO4 = E6(),
        BO4 = (A) => {
            AO4.emitWarningIfUnsupportedVersion(process.version);
            let B = eR4.resolveDefaultsModeConfig(A),
                Q = () => B().then(tR4.loadConfigsForDefaultMode),
                Z = oR4.getRuntimeConfig(A);
            aG2.emitWarningIfUnsupportedVersion(process.version);
            let D = {
                profile: A?.profile,
                logger: Z.logger
            };
            return {
                ...Z,
                ...A,
                runtime: "node",
                defaultsMode: B,
                authSchemePreference: A?.authSchemePreference ?? Gu.loadConfig(aG2.NODE_AUTH_SCHEME_PREFERENCE_OPTIONS, D),
                bodyLengthChecker: A?.bodyLengthChecker ?? sR4.calculateBodyLength,
                defaultUserAgentProvider: A?.defaultUserAgentProvider ?? sG2.createDefaultUserAgentProvider({
                    serviceId: Z.serviceId,
                    clientVersion: nR4.default.version
                }),
                maxAttempts: A?.maxAttempts ?? Gu.loadConfig(rG2.NODE_MAX_ATTEMPT_CONFIG_OPTIONS, A),
                region: A?.region ?? Gu.loadConfig(kL1.NODE_REGION_CONFIG_OPTIONS, {
                    ...kL1.NODE_REGION_CONFIG_FILE_OPTIONS,
                    ...D
                }),
                requestHandler: oG2.NodeHttpHandler.create(A?.requestHandler ?? Q),
                retryMode: A?.retryMode ?? Gu.loadConfig({
                    ...rG2.NODE_RETRY_MODE_CONFIG_OPTIONS,
                    default: async () => (await Q()).retryMode || rR4.DEFAULT_RETRY_MODE
                }, A),
                sha256: A?.sha256 ?? aR4.Hash.bind(null, "sha256"),
                streamCollector: A?.streamCollector ?? oG2.streamCollector,
                useDualstackEndpoint: A?.useDualstackEndpoint ?? Gu.loadConfig(kL1.NODE_USE_DUALSTACK_ENDPOINT_CONFIG_OPTIONS, D),
                useFipsEndpoint: A?.useFipsEndpoint ?? Gu.loadConfig(kL1.NODE_USE_FIPS_ENDPOINT_CONFIG_OPTIONS, D),
                userAgentAppId: A?.userAgentAppId ?? Gu.loadConfig(sG2.NODE_APP_ID_CONFIG_OPTIONS, D)
            }
        };
    tG2.getRuntimeConfig = BO4
});