var ZIA = E((BIA) => {
    Object.defineProperty(BIA, "__esModule", {
        value: !0
    });
    BIA.getRuntimeConfig = void 0;
    var W8Q = Eh(),
        J8Q = W8Q.__importDefault(v5A()),
        Zo1 = YI(),
        X8Q = OFA(),
        oFA = Qr1(),
        tFA = S91(),
        _H1 = H4(),
        V8Q = CB(),
        K8Q = mG(),
        eFA = h4(),
        yh = FZ(),
        AIA = _3(),
        C8Q = dG(),
        H8Q = aD(),
        z8Q = rFA(),
        E8Q = C6(),
        U8Q = cG(),
        w8Q = C6(),
        $8Q = (A) => {
            w8Q.emitWarningIfUnsupportedVersion(process.version);
            let B = U8Q.resolveDefaultsModeConfig(A),
                Q = () => B().then(E8Q.loadConfigsForDefaultMode),
                Z = z8Q.getRuntimeConfig(A);
            Zo1.emitWarningIfUnsupportedVersion(process.version);
            let D = {
                profile: A?.profile,
                logger: Z.logger,
                signingName: "bedrock"
            };
            return {
                ...Z,
                ...A,
                runtime: "node",
                defaultsMode: B,
                authSchemePreference: A?.authSchemePreference ?? yh.loadConfig(Zo1.NODE_AUTH_SCHEME_PREFERENCE_OPTIONS, D),
                bodyLengthChecker: A?.bodyLengthChecker ?? C8Q.calculateBodyLength,
                credentialDefaultProvider: A?.credentialDefaultProvider ?? X8Q.defaultProvider,
                defaultUserAgentProvider: A?.defaultUserAgentProvider ?? tFA.createDefaultUserAgentProvider({
                    serviceId: Z.serviceId,
                    clientVersion: J8Q.default.version
                }),
                httpAuthSchemes: A?.httpAuthSchemes ?? [{
                    schemeId: "aws.auth#sigv4",
                    identityProvider: (G) => G.getIdentityProvider("aws.auth#sigv4"),
                    signer: new Zo1.AwsSdkSigV4Signer
                }, {
                    schemeId: "smithy.api#httpBearerAuth",
                    identityProvider: (G) => G.getIdentityProvider("smithy.api#httpBearerAuth") || (async (F) => {
                        try {
                            return await oFA.fromEnvSigningName({
                                signingName: "bedrock"
                            })()
                        } catch (I) {
                            return await oFA.nodeProvider(F)(F)
                        }
                    }),
                    signer: new V8Q.HttpBearerAuthSigner
                }],
                maxAttempts: A?.maxAttempts ?? yh.loadConfig(eFA.NODE_MAX_ATTEMPT_CONFIG_OPTIONS, A),
                region: A?.region ?? yh.loadConfig(_H1.NODE_REGION_CONFIG_OPTIONS, {
                    ..._H1.NODE_REGION_CONFIG_FILE_OPTIONS,
                    ...D
                }),
                requestHandler: AIA.NodeHttpHandler.create(A?.requestHandler ?? Q),
                retryMode: A?.retryMode ?? yh.loadConfig({
                    ...eFA.NODE_RETRY_MODE_CONFIG_OPTIONS,
                    default: async () => (await Q()).retryMode || H8Q.DEFAULT_RETRY_MODE
                }, A),
                sha256: A?.sha256 ?? K8Q.Hash.bind(null, "sha256"),
                streamCollector: A?.streamCollector ?? AIA.streamCollector,
                useDualstackEndpoint: A?.useDualstackEndpoint ?? yh.loadConfig(_H1.NODE_USE_DUALSTACK_ENDPOINT_CONFIG_OPTIONS, D),
                useFipsEndpoint: A?.useFipsEndpoint ?? yh.loadConfig(_H1.NODE_USE_FIPS_ENDPOINT_CONFIG_OPTIONS, D),
                userAgentAppId: A?.userAgentAppId ?? yh.loadConfig(tFA.NODE_APP_ID_CONFIG_OPTIONS, D)
            }
        };
    BIA.getRuntimeConfig = $8Q
});