var Me1 = E((dUA) => {
    Object.defineProperty(dUA, "__esModule", {
        value: !0
    });
    dUA.resolveHttpAuthSchemeConfig = dUA.defaultSSOOIDCHttpAuthSchemeProvider = dUA.defaultSSOOIDCHttpAuthSchemeParametersProvider = void 0;
    var pEQ = WI(),
        Le1 = C5(),
        iEQ = async (A, B, Q) => {
            return {
                operation: Le1.getSmithyContext(B).operation,
                region: await Le1.normalizeProvider(A.region)() || (() => {
                    throw new Error("expected `region` to be configured for `aws.auth#sigv4`")
                })()
            }
        };
    dUA.defaultSSOOIDCHttpAuthSchemeParametersProvider = iEQ;

    function nEQ(A) {
        return {
            schemeId: "aws.auth#sigv4",
            signingProperties: {
                name: "sso-oauth",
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

    function aEQ(A) {
        return {
            schemeId: "smithy.api#noAuth"
        }
    }
    var sEQ = (A) => {
        let B = [];
        switch (A.operation) {
            case "CreateToken": {
                B.push(aEQ(A));
                break
            }
            default:
                B.push(nEQ(A))
        }
        return B
    };
    dUA.defaultSSOOIDCHttpAuthSchemeProvider = sEQ;
    var rEQ = (A) => {
        let B = pEQ.resolveAwsSdkSigV4Config(A);
        return Object.assign(B, {
            authSchemePreference: Le1.normalizeProvider(A.authSchemePreference ?? [])
        })
    };
    dUA.resolveHttpAuthSchemeConfig = rEQ
});