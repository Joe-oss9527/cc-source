var V80 = E((N42) => {
    Object.defineProperty(N42, "__esModule", {
        value: !0
    });
    N42.resolveHttpAuthSchemeConfig = N42.resolveStsAuthConfig = N42.defaultSTSHttpAuthSchemeProvider = N42.defaultSTSHttpAuthSchemeParametersProvider = void 0;
    var FH4 = HI(),
        X80 = C5(),
        IH4 = N81(),
        YH4 = async (A, B, Q) => {
            return {
                operation: X80.getSmithyContext(B).operation,
                region: await X80.normalizeProvider(A.region)() || (() => {
                    throw new Error("expected `region` to be configured for `aws.auth#sigv4`")
                })()
            }
        };
    N42.defaultSTSHttpAuthSchemeParametersProvider = YH4;

    function WH4(A) {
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

    function JH4(A) {
        return {
            schemeId: "smithy.api#noAuth"
        }
    }
    var XH4 = (A) => {
        let B = [];
        switch (A.operation) {
            case "AssumeRoleWithWebIdentity": {
                B.push(JH4(A));
                break
            }
            default:
                B.push(WH4(A))
        }
        return B
    };
    N42.defaultSTSHttpAuthSchemeProvider = XH4;
    var VH4 = (A) => Object.assign(A, {
        stsClientCtor: IH4.STSClient
    });
    N42.resolveStsAuthConfig = VH4;
    var KH4 = (A) => {
        let B = N42.resolveStsAuthConfig(A),
            Q = FH4.resolveAwsSdkSigV4Config(B);
        return Object.assign(Q, {
            authSchemePreference: X80.normalizeProvider(A.authSchemePreference ?? [])
        })
    };
    N42.resolveHttpAuthSchemeConfig = KH4
});