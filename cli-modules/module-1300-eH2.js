var eH2 = E((oH2) => {
    Object.defineProperty(oH2, "__esModule", {
        value: !0
    });
    oH2.getRuntimeConfig = void 0;
    var Wg4 = Au(),
        Jg4 = Wg4.__importDefault(FD0()),
        VD0 = vV(),
        aH2 = hM1(),
        gM1 = H4(),
        Xg4 = CB(),
        Vg4 = mG(),
        sH2 = h4(),
        Hu = FZ(),
        rH2 = _3(),
        Kg4 = dG(),
        Cg4 = aD(),
        Hg4 = nH2(),
        zg4 = M8(),
        Eg4 = cG(),
        Ug4 = M8(),
        wg4 = (A) => {
            Ug4.emitWarningIfUnsupportedVersion(process.version);
            let B = Eg4.resolveDefaultsModeConfig(A),
                Q = () => B().then(zg4.loadConfigsForDefaultMode),
                Z = Hg4.getRuntimeConfig(A);
            VD0.emitWarningIfUnsupportedVersion(process.version);
            let D = {
                profile: A?.profile,
                logger: Z.logger
            };
            return {
                ...Z,
                ...A,
                runtime: "node",
                defaultsMode: B,
                authSchemePreference: A?.authSchemePreference ?? Hu.loadConfig(VD0.NODE_AUTH_SCHEME_PREFERENCE_OPTIONS, D),
                bodyLengthChecker: A?.bodyLengthChecker ?? Kg4.calculateBodyLength,
                defaultUserAgentProvider: A?.defaultUserAgentProvider ?? aH2.createDefaultUserAgentProvider({
                    serviceId: Z.serviceId,
                    clientVersion: Jg4.default.version
                }),
                httpAuthSchemes: A?.httpAuthSchemes ?? [{
                    schemeId: "aws.auth#sigv4",
                    identityProvider: (G) => G.getIdentityProvider("aws.auth#sigv4") || (async (F) => await A.credentialDefaultProvider(F?.__config || {})()),
                    signer: new VD0.AwsSdkSigV4Signer
                }, {
                    schemeId: "smithy.api#noAuth",
                    identityProvider: (G) => G.getIdentityProvider("smithy.api#noAuth") || (async () => ({})),
                    signer: new Xg4.NoAuthSigner
                }],
                maxAttempts: A?.maxAttempts ?? Hu.loadConfig(sH2.NODE_MAX_ATTEMPT_CONFIG_OPTIONS, A),
                region: A?.region ?? Hu.loadConfig(gM1.NODE_REGION_CONFIG_OPTIONS, {
                    ...gM1.NODE_REGION_CONFIG_FILE_OPTIONS,
                    ...D
                }),
                requestHandler: rH2.NodeHttpHandler.create(A?.requestHandler ?? Q),
                retryMode: A?.retryMode ?? Hu.loadConfig({
                    ...sH2.NODE_RETRY_MODE_CONFIG_OPTIONS,
                    default: async () => (await Q()).retryMode || Cg4.DEFAULT_RETRY_MODE
                }, A),
                sha256: A?.sha256 ?? Vg4.Hash.bind(null, "sha256"),
                streamCollector: A?.streamCollector ?? rH2.streamCollector,
                useDualstackEndpoint: A?.useDualstackEndpoint ?? Hu.loadConfig(gM1.NODE_USE_DUALSTACK_ENDPOINT_CONFIG_OPTIONS, D),
                useFipsEndpoint: A?.useFipsEndpoint ?? Hu.loadConfig(gM1.NODE_USE_FIPS_ENDPOINT_CONFIG_OPTIONS, D),
                userAgentAppId: A?.userAgentAppId ?? Hu.loadConfig(aH2.NODE_APP_ID_CONFIG_OPTIONS, D)
            }
        };
    oH2.getRuntimeConfig = wg4
});