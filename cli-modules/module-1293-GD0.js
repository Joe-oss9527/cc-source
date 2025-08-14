var GD0 = E((DH2) => {
    Object.defineProperty(DH2, "__esModule", {
        value: !0
    });
    DH2.resolveHttpAuthSchemeConfig = DH2.resolveStsAuthConfig = DH2.defaultSTSHttpAuthSchemeProvider = DH2.defaultSTSHttpAuthSchemeParametersProvider = void 0;
    var Th4 = vV(),
        DD0 = C5(),
        Ph4 = G51(),
        Sh4 = async (A, B, Q) => {
            return {
                operation: DD0.getSmithyContext(B).operation,
                region: await DD0.normalizeProvider(A.region)() || (() => {
                    throw new Error("expected `region` to be configured for `aws.auth#sigv4`")
                })()
            }
        };
    DH2.defaultSTSHttpAuthSchemeParametersProvider = Sh4;

    function jh4(A) {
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

    function yh4(A) {
        return {
            schemeId: "smithy.api#noAuth"
        }
    }
    var kh4 = (A) => {
        let B = [];
        switch (A.operation) {
            case "AssumeRoleWithWebIdentity": {
                B.push(yh4(A));
                break
            }
            default:
                B.push(jh4(A))
        }
        return B
    };
    DH2.defaultSTSHttpAuthSchemeProvider = kh4;
    var _h4 = (A) => Object.assign(A, {
        stsClientCtor: Ph4.STSClient
    });
    DH2.resolveStsAuthConfig = _h4;
    var xh4 = (A) => {
        let B = DH2.resolveStsAuthConfig(A),
            Q = Th4.resolveAwsSdkSigV4Config(B);
        return Object.assign(Q, {
            authSchemePreference: DD0.normalizeProvider(A.authSchemePreference ?? [])
        })
    };
    DH2.resolveHttpAuthSchemeConfig = xh4
});