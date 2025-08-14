var NEA = E(($EA) => {
    Object.defineProperty($EA, "__esModule", {
        value: !0
    });
    $EA.getRuntimeConfig = void 0;
    var ZHQ = WI(),
        DHQ = CB(),
        GHQ = XQ1(),
        FHQ = VD(),
        UEA = ozA(),
        wEA = nB(),
        IHQ = mt1(),
        YHQ = EEA(),
        WHQ = (A) => {
            return {
                apiVersion: "2019-06-10",
                base64Decoder: A?.base64Decoder ?? UEA.fromBase64,
                base64Encoder: A?.base64Encoder ?? UEA.toBase64,
                disableHostPrefix: A?.disableHostPrefix ?? !1,
                endpointProvider: A?.endpointProvider ?? YHQ.defaultEndpointResolver,
                extensions: A?.extensions ?? [],
                httpAuthSchemeProvider: A?.httpAuthSchemeProvider ?? IHQ.defaultSSOHttpAuthSchemeProvider,
                httpAuthSchemes: A?.httpAuthSchemes ?? [{
                    schemeId: "aws.auth#sigv4",
                    identityProvider: (B) => B.getIdentityProvider("aws.auth#sigv4"),
                    signer: new ZHQ.AwsSdkSigV4Signer
                }, {
                    schemeId: "smithy.api#noAuth",
                    identityProvider: (B) => B.getIdentityProvider("smithy.api#noAuth") || (async () => ({})),
                    signer: new DHQ.NoAuthSigner
                }],
                logger: A?.logger ?? new GHQ.NoOpLogger,
                serviceId: A?.serviceId ?? "SSO",
                urlParser: A?.urlParser ?? FHQ.parseUrl,
                utf8Decoder: A?.utf8Decoder ?? wEA.fromUtf8,
                utf8Encoder: A?.utf8Encoder ?? wEA.toUtf8
            }
        };
    $EA.getRuntimeConfig = WHQ
});