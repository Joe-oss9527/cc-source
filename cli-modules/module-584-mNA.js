var mNA = E((gNA) => {
    Object.defineProperty(gNA, "__esModule", {
        value: !0
    });
    gNA.fromTokenFile = void 0;
    var YNQ = jN(),
        WNQ = Z9(),
        JNQ = W1("fs"),
        XNQ = P10(),
        hNA = "AWS_WEB_IDENTITY_TOKEN_FILE",
        VNQ = "AWS_ROLE_ARN",
        KNQ = "AWS_ROLE_SESSION_NAME",
        CNQ = (A = {}) => async () => {
            A.logger?.debug("@aws-sdk/credential-provider-web-identity - fromTokenFile");
            let B = A?.webIdentityTokenFile ?? process.env[hNA],
                Q = A?.roleArn ?? process.env[VNQ],
                Z = A?.roleSessionName ?? process.env[KNQ];
            if (!B || !Q) throw new WNQ.CredentialsProviderError("Web identity configuration not specified", {
                logger: A.logger
            });
            let D = await XNQ.fromWebToken({
                ...A,
                webIdentityToken: JNQ.readFileSync(B, {
                    encoding: "ascii"
                }),
                roleArn: Q,
                roleSessionName: Z
            })();
            if (B === process.env[hNA]) YNQ.setCredentialFeature(D, "CREDENTIALS_ENV_VARS_STS_WEB_ID_TOKEN", "h");
            return D
        };
    gNA.fromTokenFile = CNQ
});