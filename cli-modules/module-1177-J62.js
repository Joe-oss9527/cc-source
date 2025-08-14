var J62 = E((Y62) => {
    Object.defineProperty(Y62, "__esModule", {
        value: !0
    });
    Y62.getRuntimeConfig = void 0;
    var jH4 = cg(),
        yH4 = jH4.__importDefault(B80()),
        E80 = HI(),
        G62 = K81(),
        uN1 = H4(),
        kH4 = CB(),
        _H4 = mG(),
        F62 = h4(),
        rg = FZ(),
        I62 = _3(),
        xH4 = dG(),
        vH4 = aD(),
        bH4 = D62(),
        fH4 = m4(),
        hH4 = cG(),
        gH4 = m4(),
        uH4 = (A) => {
            gH4.emitWarningIfUnsupportedVersion(process.version);
            let B = hH4.resolveDefaultsModeConfig(A),
                Q = () => B().then(fH4.loadConfigsForDefaultMode),
                Z = bH4.getRuntimeConfig(A);
            E80.emitWarningIfUnsupportedVersion(process.version);
            let D = {
                profile: A?.profile,
                logger: Z.logger
            };
            return {
                ...Z,
                ...A,
                runtime: "node",
                defaultsMode: B,
                authSchemePreference: A?.authSchemePreference ?? rg.loadConfig(E80.NODE_AUTH_SCHEME_PREFERENCE_OPTIONS, D),
                bodyLengthChecker: A?.bodyLengthChecker ?? xH4.calculateBodyLength,
                defaultUserAgentProvider: A?.defaultUserAgentProvider ?? G62.createDefaultUserAgentProvider({
                    serviceId: Z.serviceId,
                    clientVersion: yH4.default.version
                }),
                httpAuthSchemes: A?.httpAuthSchemes ?? [{
                    schemeId: "aws.auth#sigv4",
                    identityProvider: (G) => G.getIdentityProvider("aws.auth#sigv4") || (async (F) => await A.credentialDefaultProvider(F?.__config || {})()),
                    signer: new E80.AwsSdkSigV4Signer
                }, {
                    schemeId: "smithy.api#noAuth",
                    identityProvider: (G) => G.getIdentityProvider("smithy.api#noAuth") || (async () => ({})),
                    signer: new kH4.NoAuthSigner
                }],
                maxAttempts: A?.maxAttempts ?? rg.loadConfig(F62.NODE_MAX_ATTEMPT_CONFIG_OPTIONS, A),
                region: A?.region ?? rg.loadConfig(uN1.NODE_REGION_CONFIG_OPTIONS, {
                    ...uN1.NODE_REGION_CONFIG_FILE_OPTIONS,
                    ...D
                }),
                requestHandler: I62.NodeHttpHandler.create(A?.requestHandler ?? Q),
                retryMode: A?.retryMode ?? rg.loadConfig({
                    ...F62.NODE_RETRY_MODE_CONFIG_OPTIONS,
                    default: async () => (await Q()).retryMode || vH4.DEFAULT_RETRY_MODE
                }, A),
                sha256: A?.sha256 ?? _H4.Hash.bind(null, "sha256"),
                streamCollector: A?.streamCollector ?? I62.streamCollector,
                useDualstackEndpoint: A?.useDualstackEndpoint ?? rg.loadConfig(uN1.NODE_USE_DUALSTACK_ENDPOINT_CONFIG_OPTIONS, D),
                useFipsEndpoint: A?.useFipsEndpoint ?? rg.loadConfig(uN1.NODE_USE_FIPS_ENDPOINT_CONFIG_OPTIONS, D),
                userAgentAppId: A?.userAgentAppId ?? rg.loadConfig(G62.NODE_APP_ID_CONFIG_OPTIONS, D)
            }
        };
    Y62.getRuntimeConfig = uH4
});