var SB2 = E((TB2) => {
    Object.defineProperty(TB2, "__esModule", {
        value: !0
    });
    TB2.fromHttp = void 0;
    var PX4 = cg(),
        SX4 = hz(),
        jX4 = _3(),
        RB2 = Z9(),
        yX4 = PX4.__importDefault(W1("fs/promises")),
        kX4 = wB2(),
        OB2 = qB2(),
        _X4 = MB2(),
        xX4 = "AWS_CONTAINER_CREDENTIALS_RELATIVE_URI",
        vX4 = "http://169.254.170.2",
        bX4 = "AWS_CONTAINER_CREDENTIALS_FULL_URI",
        fX4 = "AWS_CONTAINER_AUTHORIZATION_TOKEN_FILE",
        hX4 = "AWS_CONTAINER_AUTHORIZATION_TOKEN",
        gX4 = (A = {}) => {
            A.logger?.debug("@aws-sdk/credential-provider-http - fromHttp");
            let B, Q = A.awsContainerCredentialsRelativeUri ?? process.env[xX4],
                Z = A.awsContainerCredentialsFullUri ?? process.env[bX4],
                D = A.awsContainerAuthorizationToken ?? process.env[hX4],
                G = A.awsContainerAuthorizationTokenFile ?? process.env[fX4],
                F = A.logger?.constructor?.name === "NoOpLogger" || !A.logger ? console.warn : A.logger.warn;
            if (Q && Z) F("@aws-sdk/credential-provider-http: you have set both awsContainerCredentialsRelativeUri and awsContainerCredentialsFullUri."), F("awsContainerCredentialsFullUri will take precedence.");
            if (D && G) F("@aws-sdk/credential-provider-http: you have set both awsContainerAuthorizationToken and awsContainerAuthorizationTokenFile."), F("awsContainerAuthorizationToken will take precedence.");
            if (Z) B = Z;
            else if (Q) B = `${vX4}${Q}`;
            else throw new RB2.CredentialsProviderError(`No HTTP credential provider host provided.
Set AWS_CONTAINER_CREDENTIALS_FULL_URI or AWS_CONTAINER_CREDENTIALS_RELATIVE_URI.`, {
                logger: A.logger
            });
            let I = new URL(B);
            kX4.checkUrl(I, A.logger);
            let Y = new jX4.NodeHttpHandler({
                requestTimeout: A.timeout ?? 1000,
                connectionTimeout: A.timeout ?? 1000
            });
            return _X4.retryWrapper(async () => {
                let W = OB2.createGetRequest(I);
                if (D) W.headers.Authorization = D;
                else if (G) W.headers.Authorization = (await yX4.default.readFile(G)).toString();
                try {
                    let J = await Y.handle(W);
                    return OB2.getCredentials(J.response).then((X) => SX4.setCredentialFeature(X, "CREDENTIALS_HTTP", "z"))
                } catch (J) {
                    throw new RB2.CredentialsProviderError(String(J), {
                        logger: A.logger
                    })
                }
            }, A.maxRetries ?? 3, A.timeout ?? 1000)
        };
    TB2.fromHttp = gX4
});