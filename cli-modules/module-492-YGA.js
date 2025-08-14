var YGA = E((FGA) => {
    Object.defineProperty(FGA, "__esModule", {
        value: !0
    });
    FGA.getRuntimeConfig = void 0;
    var RQQ = Eh(),
        OQQ = RQQ.__importDefault(as1()),
        Xr1 = YI(),
        ZGA = S91(),
        PH1 = H4(),
        TQQ = CB(),
        PQQ = mG(),
        DGA = h4(),
        Sh = FZ(),
        GGA = _3(),
        SQQ = dG(),
        jQQ = aD(),
        yQQ = QGA(),
        kQQ = C6(),
        _QQ = cG(),
        xQQ = C6(),
        vQQ = (A) => {
            xQQ.emitWarningIfUnsupportedVersion(process.version);
            let B = _QQ.resolveDefaultsModeConfig(A),
                Q = () => B().then(kQQ.loadConfigsForDefaultMode),
                Z = yQQ.getRuntimeConfig(A);
            Xr1.emitWarningIfUnsupportedVersion(process.version);
            let D = {
                profile: A?.profile,
                logger: Z.logger
            };
            return {
                ...Z,
                ...A,
                runtime: "node",
                defaultsMode: B,
                authSchemePreference: A?.authSchemePreference ?? Sh.loadConfig(Xr1.NODE_AUTH_SCHEME_PREFERENCE_OPTIONS, D),
                bodyLengthChecker: A?.bodyLengthChecker ?? SQQ.calculateBodyLength,
                defaultUserAgentProvider: A?.defaultUserAgentProvider ?? ZGA.createDefaultUserAgentProvider({
                    serviceId: Z.serviceId,
                    clientVersion: OQQ.default.version
                }),
                httpAuthSchemes: A?.httpAuthSchemes ?? [{
                    schemeId: "aws.auth#sigv4",
                    identityProvider: (G) => G.getIdentityProvider("aws.auth#sigv4") || (async (F) => await A.credentialDefaultProvider(F?.__config || {})()),
                    signer: new Xr1.AwsSdkSigV4Signer
                }, {
                    schemeId: "smithy.api#noAuth",
                    identityProvider: (G) => G.getIdentityProvider("smithy.api#noAuth") || (async () => ({})),
                    signer: new TQQ.NoAuthSigner
                }],
                maxAttempts: A?.maxAttempts ?? Sh.loadConfig(DGA.NODE_MAX_ATTEMPT_CONFIG_OPTIONS, A),
                region: A?.region ?? Sh.loadConfig(PH1.NODE_REGION_CONFIG_OPTIONS, {
                    ...PH1.NODE_REGION_CONFIG_FILE_OPTIONS,
                    ...D
                }),
                requestHandler: GGA.NodeHttpHandler.create(A?.requestHandler ?? Q),
                retryMode: A?.retryMode ?? Sh.loadConfig({
                    ...DGA.NODE_RETRY_MODE_CONFIG_OPTIONS,
                    default: async () => (await Q()).retryMode || jQQ.DEFAULT_RETRY_MODE
                }, A),
                sha256: A?.sha256 ?? PQQ.Hash.bind(null, "sha256"),
                streamCollector: A?.streamCollector ?? GGA.streamCollector,
                useDualstackEndpoint: A?.useDualstackEndpoint ?? Sh.loadConfig(PH1.NODE_USE_DUALSTACK_ENDPOINT_CONFIG_OPTIONS, D),
                useFipsEndpoint: A?.useFipsEndpoint ?? Sh.loadConfig(PH1.NODE_USE_FIPS_ENDPOINT_CONFIG_OPTIONS, D),
                userAgentAppId: A?.userAgentAppId ?? Sh.loadConfig(ZGA.NODE_APP_ID_CONFIG_OPTIONS, D)
            }
        };
    FGA.getRuntimeConfig = vQQ
});