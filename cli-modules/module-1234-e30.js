var e30 = E((vF2) => {
    Object.defineProperty(vF2, "__esModule", {
        value: !0
    });
    vF2.resolveHttpAuthSchemeConfig = vF2.defaultSSOOIDCHttpAuthSchemeProvider = vF2.defaultSSOOIDCHttpAuthSchemeParametersProvider = void 0;
    var iO4 = UI(),
        t30 = C5(),
        nO4 = async (A, B, Q) => {
            return {
                operation: t30.getSmithyContext(B).operation,
                region: await t30.normalizeProvider(A.region)() || (() => {
                    throw new Error("expected `region` to be configured for `aws.auth#sigv4`")
                })()
            }
        };
    vF2.defaultSSOOIDCHttpAuthSchemeParametersProvider = nO4;

    function aO4(A) {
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

    function sO4(A) {
        return {
            schemeId: "smithy.api#noAuth"
        }
    }
    var rO4 = (A) => {
        let B = [];
        switch (A.operation) {
            case "CreateToken": {
                B.push(sO4(A));
                break
            }
            default:
                B.push(aO4(A))
        }
        return B
    };
    vF2.defaultSSOOIDCHttpAuthSchemeProvider = rO4;
    var oO4 = (A) => {
        let B = iO4.resolveAwsSdkSigV4Config(A);
        return Object.assign(B, {
            authSchemePreference: t30.normalizeProvider(A.authSchemePreference ?? [])
        })
    };
    vF2.resolveHttpAuthSchemeConfig = oO4
});