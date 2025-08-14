var D62 = E((Q62) => {
    Object.defineProperty(Q62, "__esModule", {
        value: !0
    });
    Q62.getRuntimeConfig = void 0;
    var LH4 = HI(),
        MH4 = CB(),
        RH4 = m4(),
        OH4 = VD(),
        A62 = F_(),
        B62 = nB(),
        TH4 = V80(),
        PH4 = e42(),
        SH4 = (A) => {
            return {
                apiVersion: "2011-06-15",
                base64Decoder: A?.base64Decoder ?? A62.fromBase64,
                base64Encoder: A?.base64Encoder ?? A62.toBase64,
                disableHostPrefix: A?.disableHostPrefix ?? !1,
                endpointProvider: A?.endpointProvider ?? PH4.defaultEndpointResolver,
                extensions: A?.extensions ?? [],
                httpAuthSchemeProvider: A?.httpAuthSchemeProvider ?? TH4.defaultSTSHttpAuthSchemeProvider,
                httpAuthSchemes: A?.httpAuthSchemes ?? [{
                    schemeId: "aws.auth#sigv4",
                    identityProvider: (B) => B.getIdentityProvider("aws.auth#sigv4"),
                    signer: new LH4.AwsSdkSigV4Signer
                }, {
                    schemeId: "smithy.api#noAuth",
                    identityProvider: (B) => B.getIdentityProvider("smithy.api#noAuth") || (async () => ({})),
                    signer: new MH4.NoAuthSigner
                }],
                logger: A?.logger ?? new RH4.NoOpLogger,
                serviceId: A?.serviceId ?? "STS",
                urlParser: A?.urlParser ?? OH4.parseUrl,
                utf8Decoder: A?.utf8Decoder ?? B62.fromUtf8,
                utf8Encoder: A?.utf8Encoder ?? B62.toUtf8
            }
        };
    Q62.getRuntimeConfig = SH4
});