var Fr1 = E(($DA) => {
    Object.defineProperty($DA, "__esModule", {
        value: !0
    });
    $DA.resolveHttpAuthSchemeConfig = $DA.resolveStsAuthConfig = $DA.defaultSTSHttpAuthSchemeProvider = $DA.defaultSTSHttpAuthSchemeParametersProvider = void 0;
    var BQQ = YI(),
        Gr1 = C5(),
        QQQ = g91(),
        ZQQ = async (A, B, Q) => {
            return {
                operation: Gr1.getSmithyContext(B).operation,
                region: await Gr1.normalizeProvider(A.region)() || (() => {
                    throw new Error("expected `region` to be configured for `aws.auth#sigv4`")
                })()
            }
        };
    $DA.defaultSTSHttpAuthSchemeParametersProvider = ZQQ;

    function DQQ(A) {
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

    function GQQ(A) {
        return {
            schemeId: "smithy.api#noAuth"
        }
    }
    var FQQ = (A) => {
        let B = [];
        switch (A.operation) {
            case "AssumeRoleWithWebIdentity": {
                B.push(GQQ(A));
                break
            }
            default:
                B.push(DQQ(A))
        }
        return B
    };
    $DA.defaultSTSHttpAuthSchemeProvider = FQQ;
    var IQQ = (A) => Object.assign(A, {
        stsClientCtor: QQQ.STSClient
    });
    $DA.resolveStsAuthConfig = IQQ;
    var YQQ = (A) => {
        let B = $DA.resolveStsAuthConfig(A),
            Q = BQQ.resolveAwsSdkSigV4Config(B);
        return Object.assign(Q, {
            authSchemePreference: Gr1.normalizeProvider(A.authSchemePreference ?? [])
        })
    };
    $DA.resolveHttpAuthSchemeConfig = YQQ
});