var LZA = E((qZA) => {
    Object.defineProperty(qZA, "__esModule", {
        value: !0
    });
    qZA.getRuntimeConfig = void 0;
    var PBQ = YI(),
        SBQ = CB(),
        jBQ = C6(),
        yBQ = VD(),
        wZA = qy(),
        $ZA = nB(),
        kBQ = ns1(),
        _BQ = UZA(),
        xBQ = (A) => {
            return {
                apiVersion: "2019-06-10",
                base64Decoder: A?.base64Decoder ?? wZA.fromBase64,
                base64Encoder: A?.base64Encoder ?? wZA.toBase64,
                disableHostPrefix: A?.disableHostPrefix ?? !1,
                endpointProvider: A?.endpointProvider ?? _BQ.defaultEndpointResolver,
                extensions: A?.extensions ?? [],
                httpAuthSchemeProvider: A?.httpAuthSchemeProvider ?? kBQ.defaultSSOOIDCHttpAuthSchemeProvider,
                httpAuthSchemes: A?.httpAuthSchemes ?? [{
                    schemeId: "aws.auth#sigv4",
                    identityProvider: (B) => B.getIdentityProvider("aws.auth#sigv4"),
                    signer: new PBQ.AwsSdkSigV4Signer
                }, {
                    schemeId: "smithy.api#noAuth",
                    identityProvider: (B) => B.getIdentityProvider("smithy.api#noAuth") || (async () => ({})),
                    signer: new SBQ.NoAuthSigner
                }],
                logger: A?.logger ?? new jBQ.NoOpLogger,
                serviceId: A?.serviceId ?? "SSO OIDC",
                urlParser: A?.urlParser ?? yBQ.parseUrl,
                utf8Decoder: A?.utf8Decoder ?? $ZA.fromUtf8,
                utf8Encoder: A?.utf8Encoder ?? $ZA.toUtf8
            }
        };
    qZA.getRuntimeConfig = xBQ
});