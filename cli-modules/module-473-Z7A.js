var Z7A = E((B7A) => {
    Object.defineProperty(B7A, "__esModule", {
        value: !0
    });
    B7A.getRuntimeConfig = void 0;
    var mAQ = YI(),
        dAQ = CB(),
        cAQ = C6(),
        lAQ = VD(),
        e3A = qy(),
        A7A = nB(),
        pAQ = bs1(),
        iAQ = t3A(),
        nAQ = (A) => {
            return {
                apiVersion: "2019-06-10",
                base64Decoder: A?.base64Decoder ?? e3A.fromBase64,
                base64Encoder: A?.base64Encoder ?? e3A.toBase64,
                disableHostPrefix: A?.disableHostPrefix ?? !1,
                endpointProvider: A?.endpointProvider ?? iAQ.defaultEndpointResolver,
                extensions: A?.extensions ?? [],
                httpAuthSchemeProvider: A?.httpAuthSchemeProvider ?? pAQ.defaultSSOHttpAuthSchemeProvider,
                httpAuthSchemes: A?.httpAuthSchemes ?? [{
                    schemeId: "aws.auth#sigv4",
                    identityProvider: (B) => B.getIdentityProvider("aws.auth#sigv4"),
                    signer: new mAQ.AwsSdkSigV4Signer
                }, {
                    schemeId: "smithy.api#noAuth",
                    identityProvider: (B) => B.getIdentityProvider("smithy.api#noAuth") || (async () => ({})),
                    signer: new dAQ.NoAuthSigner
                }],
                logger: A?.logger ?? new cAQ.NoOpLogger,
                serviceId: A?.serviceId ?? "SSO",
                urlParser: A?.urlParser ?? lAQ.parseUrl,
                utf8Decoder: A?.utf8Decoder ?? A7A.fromUtf8,
                utf8Encoder: A?.utf8Encoder ?? A7A.toUtf8
            }
        };
    B7A.getRuntimeConfig = nAQ
});