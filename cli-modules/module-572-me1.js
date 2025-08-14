var me1 = E((t$A) => {
    Object.defineProperty(t$A, "__esModule", {
        value: !0
    });
    t$A.resolveHttpAuthSchemeConfig = t$A.resolveStsAuthConfig = t$A.defaultSTSHttpAuthSchemeProvider = t$A.defaultSTSHttpAuthSchemeParametersProvider = void 0;
    var twQ = WI(),
        ue1 = C5(),
        ewQ = MQ1(),
        A$Q = async (A, B, Q) => {
            return {
                operation: ue1.getSmithyContext(B).operation,
                region: await ue1.normalizeProvider(A.region)() || (() => {
                    throw new Error("expected `region` to be configured for `aws.auth#sigv4`")
                })()
            }
        };
    t$A.defaultSTSHttpAuthSchemeParametersProvider = A$Q;

    function B$Q(A) {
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

    function Q$Q(A) {
        return {
            schemeId: "smithy.api#noAuth"
        }
    }
    var Z$Q = (A) => {
        let B = [];
        switch (A.operation) {
            case "AssumeRoleWithWebIdentity": {
                B.push(Q$Q(A));
                break
            }
            default:
                B.push(B$Q(A))
        }
        return B
    };
    t$A.defaultSTSHttpAuthSchemeProvider = Z$Q;
    var D$Q = (A) => Object.assign(A, {
        stsClientCtor: ewQ.STSClient
    });
    t$A.resolveStsAuthConfig = D$Q;
    var G$Q = (A) => {
        let B = t$A.resolveStsAuthConfig(A),
            Q = twQ.resolveAwsSdkSigV4Config(B);
        return Object.assign(Q, {
            authSchemePreference: ue1.normalizeProvider(A.authSchemePreference ?? [])
        })
    };
    t$A.resolveHttpAuthSchemeConfig = G$Q
});