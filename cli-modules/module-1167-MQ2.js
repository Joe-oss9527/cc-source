var MQ2 = E((NQ2) => {
    Object.defineProperty(NQ2, "__esModule", {
        value: !0
    });
    NQ2.getRuntimeConfig = void 0;
    var _K4 = HI(),
        xK4 = CB(),
        vK4 = m4(),
        bK4 = VD(),
        $Q2 = F_(),
        qQ2 = nB(),
        fK4 = A80(),
        hK4 = wQ2(),
        gK4 = (A) => {
            return {
                apiVersion: "2019-06-10",
                base64Decoder: A?.base64Decoder ?? $Q2.fromBase64,
                base64Encoder: A?.base64Encoder ?? $Q2.toBase64,
                disableHostPrefix: A?.disableHostPrefix ?? !1,
                endpointProvider: A?.endpointProvider ?? hK4.defaultEndpointResolver,
                extensions: A?.extensions ?? [],
                httpAuthSchemeProvider: A?.httpAuthSchemeProvider ?? fK4.defaultSSOOIDCHttpAuthSchemeProvider,
                httpAuthSchemes: A?.httpAuthSchemes ?? [{
                    schemeId: "aws.auth#sigv4",
                    identityProvider: (B) => B.getIdentityProvider("aws.auth#sigv4"),
                    signer: new _K4.AwsSdkSigV4Signer
                }, {
                    schemeId: "smithy.api#noAuth",
                    identityProvider: (B) => B.getIdentityProvider("smithy.api#noAuth") || (async () => ({})),
                    signer: new xK4.NoAuthSigner
                }],
                logger: A?.logger ?? new vK4.NoOpLogger,
                serviceId: A?.serviceId ?? "SSO OIDC",
                urlParser: A?.urlParser ?? bK4.parseUrl,
                utf8Decoder: A?.utf8Decoder ?? qQ2.fromUtf8,
                utf8Encoder: A?.utf8Encoder ?? qQ2.toUtf8
            }
        };
    NQ2.getRuntimeConfig = gK4
});