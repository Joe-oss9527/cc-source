var mt1 = E((yHA) => {
    Object.defineProperty(yHA, "__esModule", {
        value: !0
    });
    yHA.resolveHttpAuthSchemeConfig = yHA.defaultSSOHttpAuthSchemeProvider = yHA.defaultSSOHttpAuthSchemeParametersProvider = void 0;
    var BKQ = WI(),
        ut1 = C5(),
        QKQ = async (A, B, Q) => {
            return {
                operation: ut1.getSmithyContext(B).operation,
                region: await ut1.normalizeProvider(A.region)() || (() => {
                    throw new Error("expected `region` to be configured for `aws.auth#sigv4`")
                })()
            }
        };
    yHA.defaultSSOHttpAuthSchemeParametersProvider = QKQ;

    function ZKQ(A) {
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

    function uz1(A) {
        return {
            schemeId: "smithy.api#noAuth"
        }
    }
    var DKQ = (A) => {
        let B = [];
        switch (A.operation) {
            case "GetRoleCredentials": {
                B.push(uz1(A));
                break
            }
            case "ListAccountRoles": {
                B.push(uz1(A));
                break
            }
            case "ListAccounts": {
                B.push(uz1(A));
                break
            }
            case "Logout": {
                B.push(uz1(A));
                break
            }
            default:
                B.push(ZKQ(A))
        }
        return B
    };
    yHA.defaultSSOHttpAuthSchemeProvider = DKQ;
    var GKQ = (A) => {
        let B = BKQ.resolveAwsSdkSigV4Config(A);
        return Object.assign(B, {
            authSchemePreference: ut1.normalizeProvider(A.authSchemePreference ?? [])
        })
    };
    yHA.resolveHttpAuthSchemeConfig = GKQ
});