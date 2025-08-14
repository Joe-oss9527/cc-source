var bJ2 = E((xJ2) => {
    Object.defineProperty(xJ2, "__esModule", {
        value: !0
    });
    xJ2.getRuntimeConfig = void 0;
    var xy4 = UI(),
        vy4 = CB(),
        by4 = E6(),
        fy4 = VD(),
        kJ2 = E_(),
        _J2 = nB(),
        hy4 = g30(),
        gy4 = yJ2(),
        uy4 = (A) => {
            return {
                apiVersion: "2014-06-30",
                base64Decoder: A?.base64Decoder ?? kJ2.fromBase64,
                base64Encoder: A?.base64Encoder ?? kJ2.toBase64,
                disableHostPrefix: A?.disableHostPrefix ?? !1,
                endpointProvider: A?.endpointProvider ?? gy4.defaultEndpointResolver,
                extensions: A?.extensions ?? [],
                httpAuthSchemeProvider: A?.httpAuthSchemeProvider ?? hy4.defaultCognitoIdentityHttpAuthSchemeProvider,
                httpAuthSchemes: A?.httpAuthSchemes ?? [{
                    schemeId: "aws.auth#sigv4",
                    identityProvider: (B) => B.getIdentityProvider("aws.auth#sigv4"),
                    signer: new xy4.AwsSdkSigV4Signer
                }, {
                    schemeId: "smithy.api#noAuth",
                    identityProvider: (B) => B.getIdentityProvider("smithy.api#noAuth") || (async () => ({})),
                    signer: new vy4.NoAuthSigner
                }],
                logger: A?.logger ?? new by4.NoOpLogger,
                serviceId: A?.serviceId ?? "Cognito Identity",
                urlParser: A?.urlParser ?? fy4.parseUrl,
                utf8Decoder: A?.utf8Decoder ?? _J2.fromUtf8,
                utf8Encoder: A?.utf8Encoder ?? _J2.toUtf8
            }
        };
    xJ2.getRuntimeConfig = uy4
});