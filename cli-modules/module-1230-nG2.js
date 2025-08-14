var nG2 = E((pG2) => {
    Object.defineProperty(pG2, "__esModule", {
        value: !0
    });
    pG2.getRuntimeConfig = void 0;
    var gR4 = UI(),
        uR4 = CB(),
        mR4 = E6(),
        dR4 = VD(),
        cG2 = E_(),
        lG2 = nB(),
        cR4 = p30(),
        lR4 = dG2(),
        pR4 = (A) => {
            return {
                apiVersion: "2019-06-10",
                base64Decoder: A?.base64Decoder ?? cG2.fromBase64,
                base64Encoder: A?.base64Encoder ?? cG2.toBase64,
                disableHostPrefix: A?.disableHostPrefix ?? !1,
                endpointProvider: A?.endpointProvider ?? lR4.defaultEndpointResolver,
                extensions: A?.extensions ?? [],
                httpAuthSchemeProvider: A?.httpAuthSchemeProvider ?? cR4.defaultSSOHttpAuthSchemeProvider,
                httpAuthSchemes: A?.httpAuthSchemes ?? [{
                    schemeId: "aws.auth#sigv4",
                    identityProvider: (B) => B.getIdentityProvider("aws.auth#sigv4"),
                    signer: new gR4.AwsSdkSigV4Signer
                }, {
                    schemeId: "smithy.api#noAuth",
                    identityProvider: (B) => B.getIdentityProvider("smithy.api#noAuth") || (async () => ({})),
                    signer: new uR4.NoAuthSigner
                }],
                logger: A?.logger ?? new mR4.NoOpLogger,
                serviceId: A?.serviceId ?? "SSO",
                urlParser: A?.urlParser ?? dR4.parseUrl,
                utf8Decoder: A?.utf8Decoder ?? lG2.fromUtf8,
                utf8Encoder: A?.utf8Encoder ?? lG2.toUtf8
            }
        };
    pG2.getRuntimeConfig = pR4
});