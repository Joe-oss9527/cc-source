var aD0 = E((QE2) => {
    Object.defineProperty(QE2, "__esModule", {
        value: !0
    });
    QE2.resolveHttpAuthSchemeConfig = QE2.defaultSSOHttpAuthSchemeProvider = QE2.defaultSSOHttpAuthSchemeParametersProvider = void 0;
    var Qm4 = vV(),
        nD0 = C5(),
        Zm4 = async (A, B, Q) => {
            return {
                operation: nD0.getSmithyContext(B).operation,
                region: await nD0.normalizeProvider(A.region)() || (() => {
                    throw new Error("expected `region` to be configured for `aws.auth#sigv4`")
                })()
            }
        };
    QE2.defaultSSOHttpAuthSchemeParametersProvider = Zm4;

    function Dm4(A) {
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

    function iM1(A) {
        return {
            schemeId: "smithy.api#noAuth"
        }
    }
    var Gm4 = (A) => {
        let B = [];
        switch (A.operation) {
            case "GetRoleCredentials": {
                B.push(iM1(A));
                break
            }
            case "ListAccountRoles": {
                B.push(iM1(A));
                break
            }
            case "ListAccounts": {
                B.push(iM1(A));
                break
            }
            case "Logout": {
                B.push(iM1(A));
                break
            }
            default:
                B.push(Dm4(A))
        }
        return B
    };
    QE2.defaultSSOHttpAuthSchemeProvider = Gm4;
    var Fm4 = (A) => {
        let B = Qm4.resolveAwsSdkSigV4Config(A);
        return Object.assign(B, {
            authSchemePreference: nD0.normalizeProvider(A.authSchemePreference ?? [])
        })
    };
    QE2.resolveHttpAuthSchemeConfig = Fm4
});