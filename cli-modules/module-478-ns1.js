var ns1 = E((o7A) => {
    Object.defineProperty(o7A, "__esModule", {
        value: !0
    });
    o7A.resolveHttpAuthSchemeConfig = o7A.defaultSSOOIDCHttpAuthSchemeProvider = o7A.defaultSSOOIDCHttpAuthSchemeParametersProvider = void 0;
    var CBQ = YI(),
        is1 = C5(),
        HBQ = async (A, B, Q) => {
            return {
                operation: is1.getSmithyContext(B).operation,
                region: await is1.normalizeProvider(A.region)() || (() => {
                    throw new Error("expected `region` to be configured for `aws.auth#sigv4`")
                })()
            }
        };
    o7A.defaultSSOOIDCHttpAuthSchemeParametersProvider = HBQ;

    function zBQ(A) {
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

    function EBQ(A) {
        return {
            schemeId: "smithy.api#noAuth"
        }
    }
    var UBQ = (A) => {
        let B = [];
        switch (A.operation) {
            case "CreateToken": {
                B.push(EBQ(A));
                break
            }
            default:
                B.push(zBQ(A))
        }
        return B
    };
    o7A.defaultSSOOIDCHttpAuthSchemeProvider = UBQ;
    var wBQ = (A) => {
        let B = CBQ.resolveAwsSdkSigV4Config(A);
        return Object.assign(B, {
            authSchemePreference: is1.normalizeProvider(A.authSchemePreference ?? [])
        })
    };
    o7A.resolveHttpAuthSchemeConfig = wBQ
});