var Rs1 = E((_5A) => {
    Object.defineProperty(_5A, "__esModule", {
        value: !0
    });
    _5A.resolveHttpAuthSchemeConfig = _5A.defaultBedrockHttpAuthSchemeProvider = _5A.defaultBedrockHttpAuthSchemeParametersProvider = void 0;
    var T1Q = YI(),
        Ls1 = CB(),
        Ms1 = C5(),
        P1Q = async (A, B, Q) => {
            return {
                operation: Ms1.getSmithyContext(B).operation,
                region: await Ms1.normalizeProvider(A.region)() || (() => {
                    throw new Error("expected `region` to be configured for `aws.auth#sigv4`")
                })()
            }
        };
    _5A.defaultBedrockHttpAuthSchemeParametersProvider = P1Q;

    function S1Q(A) {
        return {
            schemeId: "aws.auth#sigv4",
            signingProperties: {
                name: "bedrock",
                region: A.region
            },
            propertiesExtractor: (B, Q) => ({
                signingProperties: {
                    config: B,
                    context: Q
                }
            })
        }
    }

    function j1Q(A) {
        return {
            schemeId: "smithy.api#httpBearerAuth",
            propertiesExtractor: ({
                profile: B,
                filepath: Q,
                configFilepath: Z,
                ignoreCache: D
            }, G) => ({
                identityProperties: {
                    profile: B,
                    filepath: Q,
                    configFilepath: Z,
                    ignoreCache: D
                }
            })
        }
    }
    var y1Q = (A) => {
        let B = [];
        switch (A.operation) {
            default:
                B.push(S1Q(A)), B.push(j1Q(A))
        }
        return B
    };
    _5A.defaultBedrockHttpAuthSchemeProvider = y1Q;
    var k1Q = (A) => {
        let B = Ls1.memoizeIdentityProvider(A.token, Ls1.isIdentityExpired, Ls1.doesIdentityRequireRefresh),
            Q = T1Q.resolveAwsSdkSigV4Config(A);
        return Object.assign(Q, {
            authSchemePreference: Ms1.normalizeProvider(A.authSchemePreference ?? []),
            token: B
        })
    };
    _5A.resolveHttpAuthSchemeConfig = k1Q
});