var YFA = E((FFA) => {
    Object.defineProperty(FFA, "__esModule", {
        value: !0
    });
    FFA.fromTokenFile = void 0;
    var X6Q = Ww(),
        V6Q = Z9(),
        K6Q = W1("fs"),
        C6Q = ar1(),
        GFA = "AWS_WEB_IDENTITY_TOKEN_FILE",
        H6Q = "AWS_ROLE_ARN",
        z6Q = "AWS_ROLE_SESSION_NAME",
        E6Q = (A = {}) => async () => {
            A.logger?.debug("@aws-sdk/credential-provider-web-identity - fromTokenFile");
            let B = A?.webIdentityTokenFile ?? process.env[GFA],
                Q = A?.roleArn ?? process.env[H6Q],
                Z = A?.roleSessionName ?? process.env[z6Q];
            if (!B || !Q) throw new V6Q.CredentialsProviderError("Web identity configuration not specified", {
                logger: A.logger
            });
            let D = await C6Q.fromWebToken({
                ...A,
                webIdentityToken: K6Q.readFileSync(B, {
                    encoding: "ascii"
                }),
                roleArn: Q,
                roleSessionName: Z
            })();
            if (B === process.env[GFA]) X6Q.setCredentialFeature(D, "CREDENTIALS_ENV_VARS_STS_WEB_ID_TOKEN", "h");
            return D
        };
    FFA.fromTokenFile = E6Q
});