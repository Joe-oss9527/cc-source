var J82 = E((Y82) => {
    Object.defineProperty(Y82, "__esModule", {
        value: !0
    });
    Y82.fromTokenFile = void 0;
    var zE4 = hz(),
        EE4 = Z9(),
        UE4 = W1("fs"),
        wE4 = A50(),
        I82 = "AWS_WEB_IDENTITY_TOKEN_FILE",
        $E4 = "AWS_ROLE_ARN",
        qE4 = "AWS_ROLE_SESSION_NAME",
        NE4 = (A = {}) => async () => {
            A.logger?.debug("@aws-sdk/credential-provider-web-identity - fromTokenFile");
            let B = A?.webIdentityTokenFile ?? process.env[I82],
                Q = A?.roleArn ?? process.env[$E4],
                Z = A?.roleSessionName ?? process.env[qE4];
            if (!B || !Q) throw new EE4.CredentialsProviderError("Web identity configuration not specified", {
                logger: A.logger
            });
            let D = await wE4.fromWebToken({
                ...A,
                webIdentityToken: UE4.readFileSync(B, {
                    encoding: "ascii"
                }),
                roleArn: Q,
                roleSessionName: Z
            })();
            if (B === process.env[I82]) zE4.setCredentialFeature(D, "CREDENTIALS_ENV_VARS_STS_WEB_ID_TOKEN", "h");
            return D
        };
    Y82.fromTokenFile = NE4
});