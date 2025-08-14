var QGA = E((AGA) => {
    Object.defineProperty(AGA, "__esModule", {
        value: !0
    });
    AGA.getRuntimeConfig = void 0;
    var UQQ = YI(),
        wQQ = CB(),
        $QQ = C6(),
        qQQ = VD(),
        tDA = qy(),
        eDA = nB(),
        NQQ = Fr1(),
        LQQ = oDA(),
        MQQ = (A) => {
            return {
                apiVersion: "2011-06-15",
                base64Decoder: A?.base64Decoder ?? tDA.fromBase64,
                base64Encoder: A?.base64Encoder ?? tDA.toBase64,
                disableHostPrefix: A?.disableHostPrefix ?? !1,
                endpointProvider: A?.endpointProvider ?? LQQ.defaultEndpointResolver,
                extensions: A?.extensions ?? [],
                httpAuthSchemeProvider: A?.httpAuthSchemeProvider ?? NQQ.defaultSTSHttpAuthSchemeProvider,
                httpAuthSchemes: A?.httpAuthSchemes ?? [{
                    schemeId: "aws.auth#sigv4",
                    identityProvider: (B) => B.getIdentityProvider("aws.auth#sigv4"),
                    signer: new UQQ.AwsSdkSigV4Signer
                }, {
                    schemeId: "smithy.api#noAuth",
                    identityProvider: (B) => B.getIdentityProvider("smithy.api#noAuth") || (async () => ({})),
                    signer: new wQQ.NoAuthSigner
                }],
                logger: A?.logger ?? new $QQ.NoOpLogger,
                serviceId: A?.serviceId ?? "STS",
                urlParser: A?.urlParser ?? qQQ.parseUrl,
                utf8Decoder: A?.utf8Decoder ?? eDA.fromUtf8,
                utf8Encoder: A?.utf8Encoder ?? eDA.toUtf8
            }
        };
    AGA.getRuntimeConfig = MQQ
});