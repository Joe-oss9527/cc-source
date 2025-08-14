var nV2 = E((pV2) => {
    Object.defineProperty(pV2, "__esModule", {
        value: !0
    });
    pV2.fromHttp = void 0;
    var Iv4 = Au(),
        Yv4 = ZE(),
        Wv4 = _3(),
        cV2 = Z9(),
        Jv4 = Iv4.__importDefault(W1("fs/promises")),
        Xv4 = HV2(),
        lV2 = gV2(),
        Vv4 = dV2(),
        Kv4 = "AWS_CONTAINER_CREDENTIALS_RELATIVE_URI",
        Cv4 = "http://169.254.170.2",
        Hv4 = "AWS_CONTAINER_CREDENTIALS_FULL_URI",
        zv4 = "AWS_CONTAINER_AUTHORIZATION_TOKEN_FILE",
        Ev4 = "AWS_CONTAINER_AUTHORIZATION_TOKEN",
        Uv4 = (A = {}) => {
            A.logger?.debug("@aws-sdk/credential-provider-http - fromHttp");
            let B, Q = A.awsContainerCredentialsRelativeUri ?? process.env[Kv4],
                Z = A.awsContainerCredentialsFullUri ?? process.env[Hv4],
                D = A.awsContainerAuthorizationToken ?? process.env[Ev4],
                G = A.awsContainerAuthorizationTokenFile ?? process.env[zv4],
                F = A.logger?.constructor?.name === "NoOpLogger" || !A.logger ? console.warn : A.logger.warn;
            if (Q && Z) F("@aws-sdk/credential-provider-http: you have set both awsContainerCredentialsRelativeUri and awsContainerCredentialsFullUri."), F("awsContainerCredentialsFullUri will take precedence.");
            if (D && G) F("@aws-sdk/credential-provider-http: you have set both awsContainerAuthorizationToken and awsContainerAuthorizationTokenFile."), F("awsContainerAuthorizationToken will take precedence.");
            if (Z) B = Z;
            else if (Q) B = `${Cv4}${Q}`;
            else throw new cV2.CredentialsProviderError(`No HTTP credential provider host provided.
Set AWS_CONTAINER_CREDENTIALS_FULL_URI or AWS_CONTAINER_CREDENTIALS_RELATIVE_URI.`, {
                logger: A.logger
            });
            let I = new URL(B);
            Xv4.checkUrl(I, A.logger);
            let Y = new Wv4.NodeHttpHandler({
                requestTimeout: A.timeout ?? 1000,
                connectionTimeout: A.timeout ?? 1000
            });
            return Vv4.retryWrapper(async () => {
                let W = lV2.createGetRequest(I);
                if (D) W.headers.Authorization = D;
                else if (G) W.headers.Authorization = (await Jv4.default.readFile(G)).toString();
                try {
                    let J = await Y.handle(W);
                    return lV2.getCredentials(J.response).then((X) => Yv4.setCredentialFeature(X, "CREDENTIALS_HTTP", "z"))
                } catch (J) {
                    throw new cV2.CredentialsProviderError(String(J), {
                        logger: A.logger
                    })
                }
            }, A.maxRetries ?? 3, A.timeout ?? 1000)
        };
    pV2.fromHttp = Uv4
});