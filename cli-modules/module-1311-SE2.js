var SE2 = E((TE2) => {
    Object.defineProperty(TE2, "__esModule", {
        value: !0
    });
    TE2.getRuntimeConfig = void 0;
    var Hm4 = vV(),
        zm4 = CB(),
        Em4 = M8(),
        Um4 = VD(),
        RE2 = Vu(),
        OE2 = nB(),
        wm4 = aD0(),
        $m4 = ME2(),
        qm4 = (A) => {
            return {
                apiVersion: "2019-06-10",
                base64Decoder: A?.base64Decoder ?? RE2.fromBase64,
                base64Encoder: A?.base64Encoder ?? RE2.toBase64,
                disableHostPrefix: A?.disableHostPrefix ?? !1,
                endpointProvider: A?.endpointProvider ?? $m4.defaultEndpointResolver,
                extensions: A?.extensions ?? [],
                httpAuthSchemeProvider: A?.httpAuthSchemeProvider ?? wm4.defaultSSOHttpAuthSchemeProvider,
                httpAuthSchemes: A?.httpAuthSchemes ?? [{
                    schemeId: "aws.auth#sigv4",
                    identityProvider: (B) => B.getIdentityProvider("aws.auth#sigv4"),
                    signer: new Hm4.AwsSdkSigV4Signer
                }, {
                    schemeId: "smithy.api#noAuth",
                    identityProvider: (B) => B.getIdentityProvider("smithy.api#noAuth") || (async () => ({})),
                    signer: new zm4.NoAuthSigner
                }],
                logger: A?.logger ?? new Em4.NoOpLogger,
                serviceId: A?.serviceId ?? "SSO",
                urlParser: A?.urlParser ?? Um4.parseUrl,
                utf8Decoder: A?.utf8Decoder ?? OE2.fromUtf8,
                utf8Encoder: A?.utf8Encoder ?? OE2.toUtf8
            }
        };
    TE2.getRuntimeConfig = qm4
});