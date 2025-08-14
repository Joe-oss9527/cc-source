var ECB = E((HCB) => {
    Object.defineProperty(HCB, "__esModule", {
        value: !0
    });
    HCB.getRuntimeConfig = void 0;
    var Qa6 = WI(),
        Za6 = LD1(),
        Da6 = VD(),
        KCB = nKB(),
        CCB = nB(),
        Ga6 = EE0(),
        Fa6 = VCB(),
        Ia6 = (A) => {
            return {
                apiVersion: "2023-09-30",
                base64Decoder: A?.base64Decoder ?? KCB.fromBase64,
                base64Encoder: A?.base64Encoder ?? KCB.toBase64,
                disableHostPrefix: A?.disableHostPrefix ?? !1,
                endpointProvider: A?.endpointProvider ?? Fa6.defaultEndpointResolver,
                extensions: A?.extensions ?? [],
                httpAuthSchemeProvider: A?.httpAuthSchemeProvider ?? Ga6.defaultBedrockRuntimeHttpAuthSchemeProvider,
                httpAuthSchemes: A?.httpAuthSchemes ?? [{
                    schemeId: "aws.auth#sigv4",
                    identityProvider: (B) => B.getIdentityProvider("aws.auth#sigv4"),
                    signer: new Qa6.AwsSdkSigV4Signer
                }],
                logger: A?.logger ?? new Za6.NoOpLogger,
                serviceId: A?.serviceId ?? "Bedrock Runtime",
                urlParser: A?.urlParser ?? Da6.parseUrl,
                utf8Decoder: A?.utf8Decoder ?? CCB.fromUtf8,
                utf8Encoder: A?.utf8Encoder ?? CCB.toUtf8
            }
        };
    HCB.getRuntimeConfig = Ia6
});