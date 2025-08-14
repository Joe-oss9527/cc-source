var nY2 = E((pY2) => {
    Object.defineProperty(pY2, "__esModule", {
        value: !0
    });
    pY2.getRuntimeConfig = void 0;
    var ZS4 = Bu(),
        DS4 = ZS4.__importDefault(A70()),
        z70 = UI(),
        dY2 = v81(),
        iL1 = H4(),
        GS4 = CB(),
        FS4 = mG(),
        cY2 = h4(),
        Yu = FZ(),
        lY2 = _3(),
        IS4 = dG(),
        YS4 = aD(),
        WS4 = mY2(),
        JS4 = E6(),
        XS4 = cG(),
        VS4 = E6(),
        KS4 = (A) => {
            VS4.emitWarningIfUnsupportedVersion(process.version);
            let B = XS4.resolveDefaultsModeConfig(A),
                Q = () => B().then(JS4.loadConfigsForDefaultMode),
                Z = WS4.getRuntimeConfig(A);
            z70.emitWarningIfUnsupportedVersion(process.version);
            let D = {
                profile: A?.profile,
                logger: Z.logger
            };
            return {
                ...Z,
                ...A,
                runtime: "node",
                defaultsMode: B,
                authSchemePreference: A?.authSchemePreference ?? Yu.loadConfig(z70.NODE_AUTH_SCHEME_PREFERENCE_OPTIONS, D),
                bodyLengthChecker: A?.bodyLengthChecker ?? IS4.calculateBodyLength,
                defaultUserAgentProvider: A?.defaultUserAgentProvider ?? dY2.createDefaultUserAgentProvider({
                    serviceId: Z.serviceId,
                    clientVersion: DS4.default.version
                }),
                httpAuthSchemes: A?.httpAuthSchemes ?? [{
                    schemeId: "aws.auth#sigv4",
                    identityProvider: (G) => G.getIdentityProvider("aws.auth#sigv4") || (async (F) => await A.credentialDefaultProvider(F?.__config || {})()),
                    signer: new z70.AwsSdkSigV4Signer
                }, {
                    schemeId: "smithy.api#noAuth",
                    identityProvider: (G) => G.getIdentityProvider("smithy.api#noAuth") || (async () => ({})),
                    signer: new GS4.NoAuthSigner
                }],
                maxAttempts: A?.maxAttempts ?? Yu.loadConfig(cY2.NODE_MAX_ATTEMPT_CONFIG_OPTIONS, A),
                region: A?.region ?? Yu.loadConfig(iL1.NODE_REGION_CONFIG_OPTIONS, {
                    ...iL1.NODE_REGION_CONFIG_FILE_OPTIONS,
                    ...D
                }),
                requestHandler: lY2.NodeHttpHandler.create(A?.requestHandler ?? Q),
                retryMode: A?.retryMode ?? Yu.loadConfig({
                    ...cY2.NODE_RETRY_MODE_CONFIG_OPTIONS,
                    default: async () => (await Q()).retryMode || YS4.DEFAULT_RETRY_MODE
                }, A),
                sha256: A?.sha256 ?? FS4.Hash.bind(null, "sha256"),
                streamCollector: A?.streamCollector ?? lY2.streamCollector,
                useDualstackEndpoint: A?.useDualstackEndpoint ?? Yu.loadConfig(iL1.NODE_USE_DUALSTACK_ENDPOINT_CONFIG_OPTIONS, D),
                useFipsEndpoint: A?.useFipsEndpoint ?? Yu.loadConfig(iL1.NODE_USE_FIPS_ENDPOINT_CONFIG_OPTIONS, D),
                userAgentAppId: A?.userAgentAppId ?? Yu.loadConfig(dY2.NODE_APP_ID_CONFIG_OPTIONS, D)
            }
        };
    pY2.getRuntimeConfig = KS4
});