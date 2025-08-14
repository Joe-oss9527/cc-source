var xqA = E((kqA) => {
    Object.defineProperty(kqA, "__esModule", {
        value: !0
    });
    kqA.getRuntimeConfig = void 0;
    var H$Q = WI(),
        z$Q = CB(),
        E$Q = KD(),
        U$Q = VD(),
        jqA = je1(),
        yqA = nB(),
        w$Q = me1(),
        $$Q = SqA(),
        q$Q = (A) => {
            return {
                apiVersion: "2011-06-15",
                base64Decoder: A?.base64Decoder ?? jqA.fromBase64,
                base64Encoder: A?.base64Encoder ?? jqA.toBase64,
                disableHostPrefix: A?.disableHostPrefix ?? !1,
                endpointProvider: A?.endpointProvider ?? $$Q.defaultEndpointResolver,
                extensions: A?.extensions ?? [],
                httpAuthSchemeProvider: A?.httpAuthSchemeProvider ?? w$Q.defaultSTSHttpAuthSchemeProvider,
                httpAuthSchemes: A?.httpAuthSchemes ?? [{
                    schemeId: "aws.auth#sigv4",
                    identityProvider: (B) => B.getIdentityProvider("aws.auth#sigv4"),
                    signer: new H$Q.AwsSdkSigV4Signer
                }, {
                    schemeId: "smithy.api#noAuth",
                    identityProvider: (B) => B.getIdentityProvider("smithy.api#noAuth") || (async () => ({})),
                    signer: new z$Q.NoAuthSigner
                }],
                logger: A?.logger ?? new E$Q.NoOpLogger,
                serviceId: A?.serviceId ?? "STS",
                urlParser: A?.urlParser ?? U$Q.parseUrl,
                utf8Decoder: A?.utf8Decoder ?? yqA.fromUtf8,
                utf8Encoder: A?.utf8Encoder ?? yqA.toUtf8
            }
        };
    kqA.getRuntimeConfig = q$Q
});