var rFA = E((aFA) => {
    Object.defineProperty(aFA, "__esModule", {
        value: !0
    });
    aFA.getRuntimeConfig = void 0;
    var Q8Q = YI(),
        Z8Q = CB(),
        D8Q = C6(),
        G8Q = VD(),
        iFA = qy(),
        nFA = nB(),
        F8Q = Rs1(),
        I8Q = pFA(),
        Y8Q = (A) => {
            return {
                apiVersion: "2023-04-20",
                base64Decoder: A?.base64Decoder ?? iFA.fromBase64,
                base64Encoder: A?.base64Encoder ?? iFA.toBase64,
                disableHostPrefix: A?.disableHostPrefix ?? !1,
                endpointProvider: A?.endpointProvider ?? I8Q.defaultEndpointResolver,
                extensions: A?.extensions ?? [],
                httpAuthSchemeProvider: A?.httpAuthSchemeProvider ?? F8Q.defaultBedrockHttpAuthSchemeProvider,
                httpAuthSchemes: A?.httpAuthSchemes ?? [{
                    schemeId: "aws.auth#sigv4",
                    identityProvider: (B) => B.getIdentityProvider("aws.auth#sigv4"),
                    signer: new Q8Q.AwsSdkSigV4Signer
                }, {
                    schemeId: "smithy.api#httpBearerAuth",
                    identityProvider: (B) => B.getIdentityProvider("smithy.api#httpBearerAuth"),
                    signer: new Z8Q.HttpBearerAuthSigner
                }],
                logger: A?.logger ?? new D8Q.NoOpLogger,
                serviceId: A?.serviceId ?? "Bedrock",
                urlParser: A?.urlParser ?? G8Q.parseUrl,
                utf8Decoder: A?.utf8Decoder ?? nFA.fromUtf8,
                utf8Encoder: A?.utf8Encoder ?? nFA.toUtf8
            }
        };
    aFA.getRuntimeConfig = Y8Q
});