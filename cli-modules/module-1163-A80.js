var A80 = E((t92) => {
    Object.defineProperty(t92, "__esModule", {
        value: !0
    });
    t92.resolveHttpAuthSchemeConfig = t92.defaultSSOOIDCHttpAuthSchemeProvider = t92.defaultSSOOIDCHttpAuthSchemeParametersProvider = void 0;
    var wK4 = HI(),
        e60 = C5(),
        $K4 = async (A, B, Q) => {
            return {
                operation: e60.getSmithyContext(B).operation,
                region: await e60.normalizeProvider(A.region)() || (() => {
                    throw new Error("expected `region` to be configured for `aws.auth#sigv4`")
                })()
            }
        };
    t92.defaultSSOOIDCHttpAuthSchemeParametersProvider = $K4;

    function qK4(A) {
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

    function NK4(A) {
        return {
            schemeId: "smithy.api#noAuth"
        }
    }
    var LK4 = (A) => {
        let B = [];
        switch (A.operation) {
            case "CreateToken": {
                B.push(NK4(A));
                break
            }
            default:
                B.push(qK4(A))
        }
        return B
    };
    t92.defaultSSOOIDCHttpAuthSchemeProvider = LK4;
    var MK4 = (A) => {
        let B = wK4.resolveAwsSdkSigV4Config(A);
        return Object.assign(B, {
            authSchemePreference: e60.normalizeProvider(A.authSchemePreference ?? [])
        })
    };
    t92.resolveHttpAuthSchemeConfig = MK4
});