var LCB = E((qCB) => {
    Object.defineProperty(qCB, "__esModule", {
        value: !0
    });
    qCB.getRuntimeConfig = void 0;
    var Ya6 = gXB(),
        Wa6 = Ya6.__importDefault(uXB()),
        Ja6 = WI(),
        Xa6 = v10(),
        Va6 = AKB(),
        UCB = FQ1(),
        v_1 = H4(),
        Ka6 = XKB(),
        Ca6 = mG(),
        wCB = h4(),
        D11 = FZ(),
        $CB = _3(),
        Ha6 = dG(),
        za6 = aD(),
        Ea6 = ECB(),
        Ua6 = LD1(),
        wa6 = cG(),
        $a6 = LD1(),
        qa6 = (A) => {
            $a6.emitWarningIfUnsupportedVersion(process.version);
            let B = wa6.resolveDefaultsModeConfig(A),
                Q = () => B().then(Ua6.loadConfigsForDefaultMode),
                Z = Ea6.getRuntimeConfig(A);
            Ja6.emitWarningIfUnsupportedVersion(process.version);
            let D = {
                profile: A?.profile
            };
            return {
                ...Z,
                ...A,
                runtime: "node",
                defaultsMode: B,
                bodyLengthChecker: A?.bodyLengthChecker ?? Ha6.calculateBodyLength,
                credentialDefaultProvider: A?.credentialDefaultProvider ?? Xa6.defaultProvider,
                defaultUserAgentProvider: A?.defaultUserAgentProvider ?? UCB.createDefaultUserAgentProvider({
                    serviceId: Z.serviceId,
                    clientVersion: Wa6.default.version
                }),
                eventStreamPayloadHandlerProvider: A?.eventStreamPayloadHandlerProvider ?? Va6.eventStreamPayloadHandlerProvider,
                eventStreamSerdeProvider: A?.eventStreamSerdeProvider ?? Ka6.eventStreamSerdeProvider,
                maxAttempts: A?.maxAttempts ?? D11.loadConfig(wCB.NODE_MAX_ATTEMPT_CONFIG_OPTIONS, A),
                region: A?.region ?? D11.loadConfig(v_1.NODE_REGION_CONFIG_OPTIONS, {
                    ...v_1.NODE_REGION_CONFIG_FILE_OPTIONS,
                    ...D
                }),
                requestHandler: $CB.NodeHttpHandler.create(A?.requestHandler ?? Q),
                retryMode: A?.retryMode ?? D11.loadConfig({
                    ...wCB.NODE_RETRY_MODE_CONFIG_OPTIONS,
                    default: async () => (await Q()).retryMode || za6.DEFAULT_RETRY_MODE
                }, A),
                sha256: A?.sha256 ?? Ca6.Hash.bind(null, "sha256"),
                streamCollector: A?.streamCollector ?? $CB.streamCollector,
                useDualstackEndpoint: A?.useDualstackEndpoint ?? D11.loadConfig(v_1.NODE_USE_DUALSTACK_ENDPOINT_CONFIG_OPTIONS, D),
                useFipsEndpoint: A?.useFipsEndpoint ?? D11.loadConfig(v_1.NODE_USE_FIPS_ENDPOINT_CONFIG_OPTIONS, D),
                userAgentAppId: A?.userAgentAppId ?? D11.loadConfig(UCB.NODE_APP_ID_CONFIG_OPTIONS, D)
            }
        };
    qCB.getRuntimeConfig = qa6
});