var EE0 = E((WXB) => {
    Object.defineProperty(WXB, "__esModule", {
        value: !0
    });
    WXB.resolveHttpAuthSchemeConfig = WXB.defaultBedrockRuntimeHttpAuthSchemeProvider = WXB.defaultBedrockRuntimeHttpAuthSchemeParametersProvider = void 0;
    var Ml6 = WI(),
        zE0 = C5(),
        Rl6 = async (A, B, Q) => {
            return {
                operation: zE0.getSmithyContext(B).operation,
                region: await zE0.normalizeProvider(A.region)() || (() => {
                    throw new Error("expected `region` to be configured for `aws.auth#sigv4`")
                })()
            }
        };
    WXB.defaultBedrockRuntimeHttpAuthSchemeParametersProvider = Rl6;

    function Ol6(A) {
        return {
            schemeId: "aws.auth#sigv4",
            signingProperties: {
                name: "bedrock",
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
    var Tl6 = (A) => {
        let B = [];
        switch (A.operation) {
            default:
                B.push(Ol6(A))
        }
        return B
    };
    WXB.defaultBedrockRuntimeHttpAuthSchemeProvider = Tl6;
    var Pl6 = (A) => {
        let B = Ml6.resolveAwsSdkSigV4Config(A);
        return Object.assign(B, {
            authSchemePreference: zE0.normalizeProvider(A.authSchemePreference ?? [])
        })
    };
    WXB.resolveHttpAuthSchemeConfig = Pl6
});