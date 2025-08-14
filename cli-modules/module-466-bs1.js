var bs1 = E((z3A) => {
    Object.defineProperty(z3A, "__esModule", {
        value: !0
    });
    z3A.resolveHttpAuthSchemeConfig = z3A.defaultSSOHttpAuthSchemeProvider = z3A.defaultSSOHttpAuthSchemeParametersProvider = void 0;
    var AAQ = YI(),
        vs1 = C5(),
        BAQ = async (A, B, Q) => {
            return {
                operation: vs1.getSmithyContext(B).operation,
                region: await vs1.normalizeProvider(A.region)() || (() => {
                    throw new Error("expected `region` to be configured for `aws.auth#sigv4`")
                })()
            }
        };
    z3A.defaultSSOHttpAuthSchemeParametersProvider = BAQ;

    function QAQ(A) {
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

    function WH1(A) {
        return {
            schemeId: "smithy.api#noAuth"
        }
    }
    var ZAQ = (A) => {
        let B = [];
        switch (A.operation) {
            case "GetRoleCredentials": {
                B.push(WH1(A));
                break
            }
            case "ListAccountRoles": {
                B.push(WH1(A));
                break
            }
            case "ListAccounts": {
                B.push(WH1(A));
                break
            }
            case "Logout": {
                B.push(WH1(A));
                break
            }
            default:
                B.push(QAQ(A))
        }
        return B
    };
    z3A.defaultSSOHttpAuthSchemeProvider = ZAQ;
    var DAQ = (A) => {
        let B = AAQ.resolveAwsSdkSigV4Config(A);
        return Object.assign(B, {
            authSchemePreference: vs1.normalizeProvider(A.authSchemePreference ?? [])
        })
    };
    z3A.resolveHttpAuthSchemeConfig = DAQ
});