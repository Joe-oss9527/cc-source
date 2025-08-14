var II2 = E((GI2) => {
    Object.defineProperty(GI2, "__esModule", {
        value: !0
    });
    GI2.getRuntimeConfig = void 0;
    var FT4 = UI(),
        IT4 = CB(),
        YT4 = E6(),
        WT4 = VD(),
        ZI2 = E_(),
        DI2 = nB(),
        JT4 = e30(),
        XT4 = QI2(),
        VT4 = (A) => {
            return {
                apiVersion: "2019-06-10",
                base64Decoder: A?.base64Decoder ?? ZI2.fromBase64,
                base64Encoder: A?.base64Encoder ?? ZI2.toBase64,
                disableHostPrefix: A?.disableHostPrefix ?? !1,
                endpointProvider: A?.endpointProvider ?? XT4.defaultEndpointResolver,
                extensions: A?.extensions ?? [],
                httpAuthSchemeProvider: A?.httpAuthSchemeProvider ?? JT4.defaultSSOOIDCHttpAuthSchemeProvider,
                httpAuthSchemes: A?.httpAuthSchemes ?? [{
                    schemeId: "aws.auth#sigv4",
                    identityProvider: (B) => B.getIdentityProvider("aws.auth#sigv4"),
                    signer: new FT4.AwsSdkSigV4Signer
                }, {
                    schemeId: "smithy.api#noAuth",
                    identityProvider: (B) => B.getIdentityProvider("smithy.api#noAuth") || (async () => ({})),
                    signer: new IT4.NoAuthSigner
                }],
                logger: A?.logger ?? new YT4.NoOpLogger,
                serviceId: A?.serviceId ?? "SSO OIDC",
                urlParser: A?.urlParser ?? WT4.parseUrl,
                utf8Decoder: A?.utf8Decoder ?? DI2.fromUtf8,
                utf8Encoder: A?.utf8Encoder ?? DI2.toUtf8
            }
        };
    GI2.getRuntimeConfig = VT4
});