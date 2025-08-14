var g30 = E((cD2) => {
    Object.defineProperty(cD2, "__esModule", {
        value: !0
    });
    cD2.resolveHttpAuthSchemeConfig = cD2.defaultCognitoIdentityHttpAuthSchemeProvider = cD2.defaultCognitoIdentityHttpAuthSchemeParametersProvider = void 0;
    var MM4 = UI(),
        h30 = C5(),
        RM4 = async (A, B, Q) => {
            return {
                operation: h30.getSmithyContext(B).operation,
                region: await h30.normalizeProvider(A.region)() || (() => {
                    throw new Error("expected `region` to be configured for `aws.auth#sigv4`")
                })()
            }
        };
    cD2.defaultCognitoIdentityHttpAuthSchemeParametersProvider = RM4;

    function OM4(A) {
        return {
            schemeId: "aws.auth#sigv4",
            signingProperties: {
                name: "cognito-identity",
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

    function TL1(A) {
        return {
            schemeId: "smithy.api#noAuth"
        }
    }
    var TM4 = (A) => {
        let B = [];
        switch (A.operation) {
            case "GetCredentialsForIdentity": {
                B.push(TL1(A));
                break
            }
            case "GetId": {
                B.push(TL1(A));
                break
            }
            case "GetOpenIdToken": {
                B.push(TL1(A));
                break
            }
            case "UnlinkIdentity": {
                B.push(TL1(A));
                break
            }
            default:
                B.push(OM4(A))
        }
        return B
    };
    cD2.defaultCognitoIdentityHttpAuthSchemeProvider = TM4;
    var PM4 = (A) => {
        let B = MM4.resolveAwsSdkSigV4Config(A);
        return Object.assign(B, {
            authSchemePreference: h30.normalizeProvider(A.authSchemePreference ?? [])
        })
    };
    cD2.resolveHttpAuthSchemeConfig = PM4
});