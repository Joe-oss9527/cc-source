var fU2 = E((vU2) => {
    Object.defineProperty(vU2, "__esModule", {
        value: !0
    });
    vU2.getRuntimeConfig = void 0;
    var Md4 = vV(),
        Rd4 = CB(),
        Od4 = M8(),
        Td4 = VD(),
        _U2 = Vu(),
        xU2 = nB(),
        Pd4 = BG0(),
        Sd4 = kU2(),
        jd4 = (A) => {
            return {
                apiVersion: "2019-06-10",
                base64Decoder: A?.base64Decoder ?? _U2.fromBase64,
                base64Encoder: A?.base64Encoder ?? _U2.toBase64,
                disableHostPrefix: A?.disableHostPrefix ?? !1,
                endpointProvider: A?.endpointProvider ?? Sd4.defaultEndpointResolver,
                extensions: A?.extensions ?? [],
                httpAuthSchemeProvider: A?.httpAuthSchemeProvider ?? Pd4.defaultSSOOIDCHttpAuthSchemeProvider,
                httpAuthSchemes: A?.httpAuthSchemes ?? [{
                    schemeId: "aws.auth#sigv4",
                    identityProvider: (B) => B.getIdentityProvider("aws.auth#sigv4"),
                    signer: new Md4.AwsSdkSigV4Signer
                }, {
                    schemeId: "smithy.api#noAuth",
                    identityProvider: (B) => B.getIdentityProvider("smithy.api#noAuth") || (async () => ({})),
                    signer: new Rd4.NoAuthSigner
                }],
                logger: A?.logger ?? new Od4.NoOpLogger,
                serviceId: A?.serviceId ?? "SSO OIDC",
                urlParser: A?.urlParser ?? Td4.parseUrl,
                utf8Decoder: A?.utf8Decoder ?? xU2.fromUtf8,
                utf8Encoder: A?.utf8Encoder ?? xU2.toUtf8
            }
        };
    vU2.getRuntimeConfig = jd4
});