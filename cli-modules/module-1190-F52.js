var F52 = E((D52) => {
    Object.defineProperty(D52, "__esModule", {
        value: !0
    });
    D52.getRuntimeConfig = void 0;
    var IU4 = HI(),
        YU4 = CB(),
        WU4 = m4(),
        JU4 = VD(),
        Q52 = F_(),
        Z52 = nB(),
        XU4 = u60(),
        VU4 = B52(),
        KU4 = (A) => {
            return {
                apiVersion: "2011-06-15",
                base64Decoder: A?.base64Decoder ?? Q52.fromBase64,
                base64Encoder: A?.base64Encoder ?? Q52.toBase64,
                disableHostPrefix: A?.disableHostPrefix ?? !1,
                endpointProvider: A?.endpointProvider ?? VU4.defaultEndpointResolver,
                extensions: A?.extensions ?? [],
                httpAuthSchemeProvider: A?.httpAuthSchemeProvider ?? XU4.defaultSTSHttpAuthSchemeProvider,
                httpAuthSchemes: A?.httpAuthSchemes ?? [{
                    schemeId: "aws.auth#sigv4",
                    identityProvider: (B) => B.getIdentityProvider("aws.auth#sigv4"),
                    signer: new IU4.AwsSdkSigV4Signer
                }, {
                    schemeId: "smithy.api#noAuth",
                    identityProvider: (B) => B.getIdentityProvider("smithy.api#noAuth") || (async () => ({})),
                    signer: new YU4.NoAuthSigner
                }],
                logger: A?.logger ?? new WU4.NoOpLogger,
                serviceId: A?.serviceId ?? "STS",
                urlParser: A?.urlParser ?? JU4.parseUrl,
                utf8Decoder: A?.utf8Decoder ?? Z52.fromUtf8,
                utf8Encoder: A?.utf8Encoder ?? Z52.toUtf8
            }
        };
    D52.getRuntimeConfig = KU4
});