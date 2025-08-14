var rwA = E((awA) => {
    Object.defineProperty(awA, "__esModule", {
        value: !0
    });
    awA.getRuntimeConfig = void 0;
    var HUQ = WI(),
        zUQ = CB(),
        EUQ = KD(),
        UUQ = VD(),
        iwA = je1(),
        nwA = nB(),
        wUQ = Me1(),
        $UQ = pwA(),
        qUQ = (A) => {
            return {
                apiVersion: "2019-06-10",
                base64Decoder: A?.base64Decoder ?? iwA.fromBase64,
                base64Encoder: A?.base64Encoder ?? iwA.toBase64,
                disableHostPrefix: A?.disableHostPrefix ?? !1,
                endpointProvider: A?.endpointProvider ?? $UQ.defaultEndpointResolver,
                extensions: A?.extensions ?? [],
                httpAuthSchemeProvider: A?.httpAuthSchemeProvider ?? wUQ.defaultSSOOIDCHttpAuthSchemeProvider,
                httpAuthSchemes: A?.httpAuthSchemes ?? [{
                    schemeId: "aws.auth#sigv4",
                    identityProvider: (B) => B.getIdentityProvider("aws.auth#sigv4"),
                    signer: new HUQ.AwsSdkSigV4Signer
                }, {
                    schemeId: "smithy.api#noAuth",
                    identityProvider: (B) => B.getIdentityProvider("smithy.api#noAuth") || (async () => ({})),
                    signer: new zUQ.NoAuthSigner
                }],
                logger: A?.logger ?? new EUQ.NoOpLogger,
                serviceId: A?.serviceId ?? "SSO OIDC",
                urlParser: A?.urlParser ?? UUQ.parseUrl,
                utf8Decoder: A?.utf8Decoder ?? nwA.fromUtf8,
                utf8Encoder: A?.utf8Encoder ?? nwA.toUtf8
            }
        };
    awA.getRuntimeConfig = qUQ
});