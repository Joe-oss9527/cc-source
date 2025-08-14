var mY2 = E((gY2) => {
    Object.defineProperty(gY2, "__esModule", {
        value: !0
    });
    gY2.getRuntimeConfig = void 0;
    var rP4 = UI(),
        oP4 = CB(),
        tP4 = E6(),
        eP4 = VD(),
        fY2 = E_(),
        hY2 = nB(),
        AS4 = X70(),
        BS4 = bY2(),
        QS4 = (A) => {
            return {
                apiVersion: "2011-06-15",
                base64Decoder: A?.base64Decoder ?? fY2.fromBase64,
                base64Encoder: A?.base64Encoder ?? fY2.toBase64,
                disableHostPrefix: A?.disableHostPrefix ?? !1,
                endpointProvider: A?.endpointProvider ?? BS4.defaultEndpointResolver,
                extensions: A?.extensions ?? [],
                httpAuthSchemeProvider: A?.httpAuthSchemeProvider ?? AS4.defaultSTSHttpAuthSchemeProvider,
                httpAuthSchemes: A?.httpAuthSchemes ?? [{
                    schemeId: "aws.auth#sigv4",
                    identityProvider: (B) => B.getIdentityProvider("aws.auth#sigv4"),
                    signer: new rP4.AwsSdkSigV4Signer
                }, {
                    schemeId: "smithy.api#noAuth",
                    identityProvider: (B) => B.getIdentityProvider("smithy.api#noAuth") || (async () => ({})),
                    signer: new oP4.NoAuthSigner
                }],
                logger: A?.logger ?? new tP4.NoOpLogger,
                serviceId: A?.serviceId ?? "STS",
                urlParser: A?.urlParser ?? eP4.parseUrl,
                utf8Decoder: A?.utf8Decoder ?? hY2.fromUtf8,
                utf8Encoder: A?.utf8Encoder ?? hY2.toUtf8
            }
        };
    gY2.getRuntimeConfig = QS4
});