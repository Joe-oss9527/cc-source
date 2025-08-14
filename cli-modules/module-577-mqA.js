var mqA = E((gqA) => {
    Object.defineProperty(gqA, "__esModule", {
        value: !0
    });
    gqA.getRuntimeConfig = void 0;
    var N$Q = Oe1(),
        L$Q = N$Q.__importDefault(Te1()),
        vqA = WI(),
        bqA = FQ1(),
        ME1 = H4(),
        M$Q = CB(),
        R$Q = mG(),
        fqA = h4(),
        oi = FZ(),
        hqA = _3(),
        O$Q = dG(),
        T$Q = aD(),
        P$Q = xqA(),
        S$Q = KD(),
        j$Q = cG(),
        y$Q = KD(),
        k$Q = (A) => {
            y$Q.emitWarningIfUnsupportedVersion(process.version);
            let B = j$Q.resolveDefaultsModeConfig(A),
                Q = () => B().then(S$Q.loadConfigsForDefaultMode),
                Z = P$Q.getRuntimeConfig(A);
            vqA.emitWarningIfUnsupportedVersion(process.version);
            let D = {
                profile: A?.profile
            };
            return {
                ...Z,
                ...A,
                runtime: "node",
                defaultsMode: B,
                bodyLengthChecker: A?.bodyLengthChecker ?? O$Q.calculateBodyLength,
                defaultUserAgentProvider: A?.defaultUserAgentProvider ?? bqA.createDefaultUserAgentProvider({
                    serviceId: Z.serviceId,
                    clientVersion: L$Q.default.version
                }),
                httpAuthSchemes: A?.httpAuthSchemes ?? [{
                    schemeId: "aws.auth#sigv4",
                    identityProvider: (G) => G.getIdentityProvider("aws.auth#sigv4") || (async (F) => await A.credentialDefaultProvider(F?.__config || {})()),
                    signer: new vqA.AwsSdkSigV4Signer
                }, {
                    schemeId: "smithy.api#noAuth",
                    identityProvider: (G) => G.getIdentityProvider("smithy.api#noAuth") || (async () => ({})),
                    signer: new M$Q.NoAuthSigner
                }],
                maxAttempts: A?.maxAttempts ?? oi.loadConfig(fqA.NODE_MAX_ATTEMPT_CONFIG_OPTIONS, A),
                region: A?.region ?? oi.loadConfig(ME1.NODE_REGION_CONFIG_OPTIONS, {
                    ...ME1.NODE_REGION_CONFIG_FILE_OPTIONS,
                    ...D
                }),
                requestHandler: hqA.NodeHttpHandler.create(A?.requestHandler ?? Q),
                retryMode: A?.retryMode ?? oi.loadConfig({
                    ...fqA.NODE_RETRY_MODE_CONFIG_OPTIONS,
                    default: async () => (await Q()).retryMode || T$Q.DEFAULT_RETRY_MODE
                }, A),
                sha256: A?.sha256 ?? R$Q.Hash.bind(null, "sha256"),
                streamCollector: A?.streamCollector ?? hqA.streamCollector,
                useDualstackEndpoint: A?.useDualstackEndpoint ?? oi.loadConfig(ME1.NODE_USE_DUALSTACK_ENDPOINT_CONFIG_OPTIONS, D),
                useFipsEndpoint: A?.useFipsEndpoint ?? oi.loadConfig(ME1.NODE_USE_FIPS_ENDPOINT_CONFIG_OPTIONS, D),
                userAgentAppId: A?.userAgentAppId ?? oi.loadConfig(bqA.NODE_APP_ID_CONFIG_OPTIONS, D)
            }
        };
    gqA.getRuntimeConfig = k$Q
});