var hw2 = E((bw2) => {
    Object.defineProperty(bw2, "__esModule", {
        value: !0
    });
    bw2.fromTokenFile = void 0;
    var Bl4 = ZE(),
        Ql4 = Z9(),
        Zl4 = W1("fs"),
        Dl4 = JG0(),
        vw2 = "AWS_WEB_IDENTITY_TOKEN_FILE",
        Gl4 = "AWS_ROLE_ARN",
        Fl4 = "AWS_ROLE_SESSION_NAME",
        Il4 = (A = {}) => async () => {
            A.logger?.debug("@aws-sdk/credential-provider-web-identity - fromTokenFile");
            let B = A?.webIdentityTokenFile ?? process.env[vw2],
                Q = A?.roleArn ?? process.env[Gl4],
                Z = A?.roleSessionName ?? process.env[Fl4];
            if (!B || !Q) throw new Ql4.CredentialsProviderError("Web identity configuration not specified", {
                logger: A.logger
            });
            let D = await Dl4.fromWebToken({
                ...A,
                webIdentityToken: Zl4.readFileSync(B, {
                    encoding: "ascii"
                }),
                roleArn: Q,
                roleSessionName: Z
            })();
            if (B === process.env[vw2]) Bl4.setCredentialFeature(D, "CREDENTIALS_ENV_VARS_STS_WEB_ID_TOKEN", "h");
            return D
        };
    bw2.fromTokenFile = Il4
});