var z7A = E((C7A) => {
    Object.defineProperty(C7A, "__esModule", {
        value: !0
    });
    C7A.getRuntimeConfig = void 0;
    var C2Q = Eh(),
        H2Q = C2Q.__importDefault(U3A()),
        J7A = YI(),
        X7A = S91(),
        CH1 = H4(),
        z2Q = mG(),
        V7A = h4(),
        Oh = FZ(),
        K7A = _3(),
        E2Q = dG(),
        U2Q = aD(),
        w2Q = Z7A(),
        $2Q = C6(),
        q2Q = cG(),
        N2Q = C6(),
        L2Q = (A) => {
            N2Q.emitWarningIfUnsupportedVersion(process.version);
            let B = q2Q.resolveDefaultsModeConfig(A),
                Q = () => B().then($2Q.loadConfigsForDefaultMode),
                Z = w2Q.getRuntimeConfig(A);
            J7A.emitWarningIfUnsupportedVersion(process.version);
            let D = {
                profile: A?.profile,
                logger: Z.logger
            };
            return {
                ...Z,
                ...A,
                runtime: "node",
                defaultsMode: B,
                authSchemePreference: A?.authSchemePreference ?? Oh.loadConfig(J7A.NODE_AUTH_SCHEME_PREFERENCE_OPTIONS, D),
                bodyLengthChecker: A?.bodyLengthChecker ?? E2Q.calculateBodyLength,
                defaultUserAgentProvider: A?.defaultUserAgentProvider ?? X7A.createDefaultUserAgentProvider({
                    serviceId: Z.serviceId,
                    clientVersion: H2Q.default.version
                }),
                maxAttempts: A?.maxAttempts ?? Oh.loadConfig(V7A.NODE_MAX_ATTEMPT_CONFIG_OPTIONS, A),
                region: A?.region ?? Oh.loadConfig(CH1.NODE_REGION_CONFIG_OPTIONS, {
                    ...CH1.NODE_REGION_CONFIG_FILE_OPTIONS,
                    ...D
                }),
                requestHandler: K7A.NodeHttpHandler.create(A?.requestHandler ?? Q),
                retryMode: A?.retryMode ?? Oh.loadConfig({
                    ...V7A.NODE_RETRY_MODE_CONFIG_OPTIONS,
                    default: async () => (await Q()).retryMode || U2Q.DEFAULT_RETRY_MODE
                }, A),
                sha256: A?.sha256 ?? z2Q.Hash.bind(null, "sha256"),
                streamCollector: A?.streamCollector ?? K7A.streamCollector,
                useDualstackEndpoint: A?.useDualstackEndpoint ?? Oh.loadConfig(CH1.NODE_USE_DUALSTACK_ENDPOINT_CONFIG_OPTIONS, D),
                useFipsEndpoint: A?.useFipsEndpoint ?? Oh.loadConfig(CH1.NODE_USE_FIPS_ENDPOINT_CONFIG_OPTIONS, D),
                userAgentAppId: A?.userAgentAppId ?? Oh.loadConfig(X7A.NODE_APP_ID_CONFIG_OPTIONS, D)
            }
        };
    C7A.getRuntimeConfig = L2Q
});