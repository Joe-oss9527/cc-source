var i60 = E((jB2) => {
    Object.defineProperty(jB2, "__esModule", {
        value: !0
    });
    jB2.resolveHttpAuthSchemeConfig = jB2.defaultSSOHttpAuthSchemeProvider = jB2.defaultSSOHttpAuthSchemeParametersProvider = void 0;
    var dX4 = HI(),
        p60 = C5(),
        cX4 = async (A, B, Q) => {
            return {
                operation: p60.getSmithyContext(B).operation,
                region: await p60.normalizeProvider(A.region)() || (() => {
                    throw new Error("expected `region` to be configured for `aws.auth#sigv4`")
                })()
            }
        };
    jB2.defaultSSOHttpAuthSchemeParametersProvider = cX4;

    function lX4(A) {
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

    function LN1(A) {
        return {
            schemeId: "smithy.api#noAuth"
        }
    }
    var pX4 = (A) => {
        let B = [];
        switch (A.operation) {
            case "GetRoleCredentials": {
                B.push(LN1(A));
                break
            }
            case "ListAccountRoles": {
                B.push(LN1(A));
                break
            }
            case "ListAccounts": {
                B.push(LN1(A));
                break
            }
            case "Logout": {
                B.push(LN1(A));
                break
            }
            default:
                B.push(lX4(A))
        }
        return B
    };
    jB2.defaultSSOHttpAuthSchemeProvider = pX4;
    var iX4 = (A) => {
        let B = dX4.resolveAwsSdkSigV4Config(A);
        return Object.assign(B, {
            authSchemePreference: p60.normalizeProvider(A.authSchemePreference ?? [])
        })
    };
    jB2.resolveHttpAuthSchemeConfig = iX4
});