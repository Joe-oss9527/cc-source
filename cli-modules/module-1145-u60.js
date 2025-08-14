var u60 = E((ZB2) => {
    Object.defineProperty(ZB2, "__esModule", {
        value: !0
    });
    ZB2.resolveHttpAuthSchemeConfig = ZB2.resolveStsAuthConfig = ZB2.defaultSTSHttpAuthSchemeProvider = ZB2.defaultSTSHttpAuthSchemeParametersProvider = void 0;
    var nJ4 = HI(),
        g60 = C5(),
        aJ4 = V81(),
        sJ4 = async (A, B, Q) => {
            return {
                operation: g60.getSmithyContext(B).operation,
                region: await g60.normalizeProvider(A.region)() || (() => {
                    throw new Error("expected `region` to be configured for `aws.auth#sigv4`")
                })()
            }
        };
    ZB2.defaultSTSHttpAuthSchemeParametersProvider = sJ4;

    function rJ4(A) {
        return {
            schemeId: "aws.auth#sigv4",
            signingProperties: {
                name: "sts",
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

    function QB2(A) {
        return {
            schemeId: "smithy.api#noAuth"
        }
    }
    var oJ4 = (A) => {
        let B = [];
        switch (A.operation) {
            case "AssumeRoleWithSAML": {
                B.push(QB2(A));
                break
            }
            case "AssumeRoleWithWebIdentity": {
                B.push(QB2(A));
                break
            }
            default:
                B.push(rJ4(A))
        }
        return B
    };
    ZB2.defaultSTSHttpAuthSchemeProvider = oJ4;
    var tJ4 = (A) => Object.assign(A, {
        stsClientCtor: aJ4.STSClient
    });
    ZB2.resolveStsAuthConfig = tJ4;
    var eJ4 = (A) => {
        let B = ZB2.resolveStsAuthConfig(A),
            Q = nJ4.resolveAwsSdkSigV4Config(B);
        return Object.assign(Q, {
            authSchemePreference: g60.normalizeProvider(A.authSchemePreference ?? [])
        })
    };
    ZB2.resolveHttpAuthSchemeConfig = eJ4
});