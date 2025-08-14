var X70 = E((GY2) => {
    Object.defineProperty(GY2, "__esModule", {
        value: !0
    });
    GY2.resolveHttpAuthSchemeConfig = GY2.resolveStsAuthConfig = GY2.defaultSTSHttpAuthSchemeProvider = GY2.defaultSTSHttpAuthSchemeParametersProvider = void 0;
    var _P4 = UI(),
        J70 = C5(),
        xP4 = l81(),
        vP4 = async (A, B, Q) => {
            return {
                operation: J70.getSmithyContext(B).operation,
                region: await J70.normalizeProvider(A.region)() || (() => {
                    throw new Error("expected `region` to be configured for `aws.auth#sigv4`")
                })()
            }
        };
    GY2.defaultSTSHttpAuthSchemeParametersProvider = vP4;

    function bP4(A) {
        return {
            schemeId: "aws.auth#sigv4",
            signingProperties: {
                name: "sts",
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

    function fP4(A) {
        return {
            schemeId: "smithy.api#noAuth"
        }
    }
    var hP4 = (A) => {
        let B = [];
        switch (A.operation) {
            case "AssumeRoleWithWebIdentity": {
                B.push(fP4(A));
                break
            }
            default:
                B.push(bP4(A))
        }
        return B
    };
    GY2.defaultSTSHttpAuthSchemeProvider = hP4;
    var gP4 = (A) => Object.assign(A, {
        stsClientCtor: xP4.STSClient
    });
    GY2.resolveStsAuthConfig = gP4;
    var uP4 = (A) => {
        let B = GY2.resolveStsAuthConfig(A),
            Q = _P4.resolveAwsSdkSigV4Config(B);
        return Object.assign(Q, {
            authSchemePreference: J70.normalizeProvider(A.authSchemePreference ?? [])
        })
    };
    GY2.resolveHttpAuthSchemeConfig = uP4
});