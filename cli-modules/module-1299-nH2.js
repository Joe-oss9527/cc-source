var nH2 = E((pH2) => {
    Object.defineProperty(pH2, "__esModule", {
        value: !0
    });
    pH2.getRuntimeConfig = void 0;
    var Qg4 = vV(),
        Zg4 = CB(),
        Dg4 = M8(),
        Gg4 = VD(),
        cH2 = Vu(),
        lH2 = nB(),
        Fg4 = GD0(),
        Ig4 = dH2(),
        Yg4 = (A) => {
            return {
                apiVersion: "2011-06-15",
                base64Decoder: A?.base64Decoder ?? cH2.fromBase64,
                base64Encoder: A?.base64Encoder ?? cH2.toBase64,
                disableHostPrefix: A?.disableHostPrefix ?? !1,
                endpointProvider: A?.endpointProvider ?? Ig4.defaultEndpointResolver,
                extensions: A?.extensions ?? [],
                httpAuthSchemeProvider: A?.httpAuthSchemeProvider ?? Fg4.defaultSTSHttpAuthSchemeProvider,
                httpAuthSchemes: A?.httpAuthSchemes ?? [{
                    schemeId: "aws.auth#sigv4",
                    identityProvider: (B) => B.getIdentityProvider("aws.auth#sigv4"),
                    signer: new Qg4.AwsSdkSigV4Signer
                }, {
                    schemeId: "smithy.api#noAuth",
                    identityProvider: (B) => B.getIdentityProvider("smithy.api#noAuth") || (async () => ({})),
                    signer: new Zg4.NoAuthSigner
                }],
                logger: A?.logger ?? new Dg4.NoOpLogger,
                serviceId: A?.serviceId ?? "STS",
                urlParser: A?.urlParser ?? Gg4.parseUrl,
                utf8Decoder: A?.utf8Decoder ?? lH2.fromUtf8,
                utf8Encoder: A?.utf8Encoder ?? lH2.toUtf8
            }
        };
    pH2.getRuntimeConfig = Yg4
});