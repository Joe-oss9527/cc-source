var BG0 = E((XU2) => {
    Object.defineProperty(XU2, "__esModule", {
        value: !0
    });
    XU2.resolveHttpAuthSchemeConfig = XU2.defaultSSOOIDCHttpAuthSchemeProvider = XU2.defaultSSOOIDCHttpAuthSchemeParametersProvider = void 0;
    var Xd4 = vV(),
        AG0 = C5(),
        Vd4 = async (A, B, Q) => {
            return {
                operation: AG0.getSmithyContext(B).operation,
                region: await AG0.normalizeProvider(A.region)() || (() => {
                    throw new Error("expected `region` to be configured for `aws.auth#sigv4`")
                })()
            }
        };
    XU2.defaultSSOOIDCHttpAuthSchemeParametersProvider = Vd4;

    function Kd4(A) {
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

    function Cd4(A) {
        return {
            schemeId: "smithy.api#noAuth"
        }
    }
    var Hd4 = (A) => {
        let B = [];
        switch (A.operation) {
            case "CreateToken": {
                B.push(Cd4(A));
                break
            }
            default:
                B.push(Kd4(A))
        }
        return B
    };
    XU2.defaultSSOOIDCHttpAuthSchemeProvider = Hd4;
    var zd4 = (A) => {
        let B = Xd4.resolveAwsSdkSigV4Config(A);
        return Object.assign(B, {
            authSchemePreference: AG0.normalizeProvider(A.authSchemePreference ?? [])
        })
    };
    XU2.resolveHttpAuthSchemeConfig = zd4
});