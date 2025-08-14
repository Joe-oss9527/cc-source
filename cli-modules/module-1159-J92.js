var J92 = E((Y92) => {
    Object.defineProperty(Y92, "__esModule", {
        value: !0
    });
    Y92.getRuntimeConfig = void 0;
    var VV4 = HI(),
        KV4 = CB(),
        CV4 = m4(),
        HV4 = VD(),
        F92 = F_(),
        I92 = nB(),
        zV4 = i60(),
        EV4 = G92(),
        UV4 = (A) => {
            return {
                apiVersion: "2019-06-10",
                base64Decoder: A?.base64Decoder ?? F92.fromBase64,
                base64Encoder: A?.base64Encoder ?? F92.toBase64,
                disableHostPrefix: A?.disableHostPrefix ?? !1,
                endpointProvider: A?.endpointProvider ?? EV4.defaultEndpointResolver,
                extensions: A?.extensions ?? [],
                httpAuthSchemeProvider: A?.httpAuthSchemeProvider ?? zV4.defaultSSOHttpAuthSchemeProvider,
                httpAuthSchemes: A?.httpAuthSchemes ?? [{
                    schemeId: "aws.auth#sigv4",
                    identityProvider: (B) => B.getIdentityProvider("aws.auth#sigv4"),
                    signer: new VV4.AwsSdkSigV4Signer
                }, {
                    schemeId: "smithy.api#noAuth",
                    identityProvider: (B) => B.getIdentityProvider("smithy.api#noAuth") || (async () => ({})),
                    signer: new KV4.NoAuthSigner
                }],
                logger: A?.logger ?? new CV4.NoOpLogger,
                serviceId: A?.serviceId ?? "SSO",
                urlParser: A?.urlParser ?? HV4.parseUrl,
                utf8Decoder: A?.utf8Decoder ?? I92.fromUtf8,
                utf8Encoder: A?.utf8Encoder ?? I92.toUtf8
            }
        };
    Y92.getRuntimeConfig = UV4
});