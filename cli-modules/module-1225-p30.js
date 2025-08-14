var p30 = E((KG2) => {
    Object.defineProperty(KG2, "__esModule", {
        value: !0
    });
    KG2.resolveHttpAuthSchemeConfig = KG2.defaultSSOHttpAuthSchemeProvider = KG2.defaultSSOHttpAuthSchemeParametersProvider = void 0;
    var HR4 = UI(),
        l30 = C5(),
        zR4 = async (A, B, Q) => {
            return {
                operation: l30.getSmithyContext(B).operation,
                region: await l30.normalizeProvider(A.region)() || (() => {
                    throw new Error("expected `region` to be configured for `aws.auth#sigv4`")
                })()
            }
        };
    KG2.defaultSSOHttpAuthSchemeParametersProvider = zR4;

    function ER4(A) {
        return {
            schemeId: "aws.auth#sigv4",
            signingProperties: {
                name: "awsssoportal",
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

    function SL1(A) {
        return {
            schemeId: "smithy.api#noAuth"
        }
    }
    var UR4 = (A) => {
        let B = [];
        switch (A.operation) {
            case "GetRoleCredentials": {
                B.push(SL1(A));
                break
            }
            case "ListAccountRoles": {
                B.push(SL1(A));
                break
            }
            case "ListAccounts": {
                B.push(SL1(A));
                break
            }
            case "Logout": {
                B.push(SL1(A));
                break
            }
            default:
                B.push(ER4(A))
        }
        return B
    };
    KG2.defaultSSOHttpAuthSchemeProvider = UR4;
    var wR4 = (A) => {
        let B = HR4.resolveAwsSdkSigV4Config(A);
        return Object.assign(B, {
            authSchemePreference: l30.normalizeProvider(A.authSchemePreference ?? [])
        })
    };
    KG2.resolveHttpAuthSchemeConfig = wR4
});