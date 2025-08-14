var nW2 = E((pW2) => {
    Object.defineProperty(pW2, "__esModule", {
        value: !0
    });
    pW2.fromTokenFile = void 0;
    var cj4 = aw(),
        lj4 = Z9(),
        pj4 = W1("fs"),
        ij4 = e70(),
        lW2 = "AWS_WEB_IDENTITY_TOKEN_FILE",
        nj4 = "AWS_ROLE_ARN",
        aj4 = "AWS_ROLE_SESSION_NAME",
        sj4 = (A = {}) => async () => {
            A.logger?.debug("@aws-sdk/credential-provider-web-identity - fromTokenFile");
            let B = A?.webIdentityTokenFile ?? process.env[lW2],
                Q = A?.roleArn ?? process.env[nj4],
                Z = A?.roleSessionName ?? process.env[aj4];
            if (!B || !Q) throw new lj4.CredentialsProviderError("Web identity configuration not specified", {
                logger: A.logger
            });
            let D = await ij4.fromWebToken({
                ...A,
                webIdentityToken: pj4.readFileSync(B, {
                    encoding: "ascii"
                }),
                roleArn: Q,
                roleSessionName: Z
            })();
            if (B === process.env[lW2]) cj4.setCredentialFeature(D, "CREDENTIALS_ENV_VARS_STS_WEB_ID_TOKEN", "h");
            return D
        };
    pW2.fromTokenFile = sj4
});