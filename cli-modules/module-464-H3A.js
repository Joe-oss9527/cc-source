var H3A = E((K3A) => {
    Object.defineProperty(K3A, "__esModule", {
        value: !0
    });
    K3A.fromHttp = void 0;
    var u0Q = Eh(),
        m0Q = Ww(),
        d0Q = _3(),
        X3A = Z9(),
        c0Q = u0Q.__importDefault(W1("fs/promises")),
        l0Q = G3A(),
        V3A = I3A(),
        p0Q = J3A(),
        i0Q = "AWS_CONTAINER_CREDENTIALS_RELATIVE_URI",
        n0Q = "http://169.254.170.2",
        a0Q = "AWS_CONTAINER_CREDENTIALS_FULL_URI",
        s0Q = "AWS_CONTAINER_AUTHORIZATION_TOKEN_FILE",
        r0Q = "AWS_CONTAINER_AUTHORIZATION_TOKEN",
        o0Q = (A = {}) => {
            A.logger?.debug("@aws-sdk/credential-provider-http - fromHttp");
            let B, Q = A.awsContainerCredentialsRelativeUri ?? process.env[i0Q],
                Z = A.awsContainerCredentialsFullUri ?? process.env[a0Q],
                D = A.awsContainerAuthorizationToken ?? process.env[r0Q],
                G = A.awsContainerAuthorizationTokenFile ?? process.env[s0Q],
                F = A.logger?.constructor?.name === "NoOpLogger" || !A.logger ? console.warn : A.logger.warn;
            if (Q && Z) F("@aws-sdk/credential-provider-http: you have set both awsContainerCredentialsRelativeUri and awsContainerCredentialsFullUri."), F("awsContainerCredentialsFullUri will take precedence.");
            if (D && G) F("@aws-sdk/credential-provider-http: you have set both awsContainerAuthorizationToken and awsContainerAuthorizationTokenFile."), F("awsContainerAuthorizationToken will take precedence.");
            if (Z) B = Z;
            else if (Q) B = `${n0Q}${Q}`;
            else throw new X3A.CredentialsProviderError(`No HTTP credential provider host provided.
Set AWS_CONTAINER_CREDENTIALS_FULL_URI or AWS_CONTAINER_CREDENTIALS_RELATIVE_URI.`, {
                logger: A.logger
            });
            let I = new URL(B);
            l0Q.checkUrl(I, A.logger);
            let Y = new d0Q.NodeHttpHandler({
                requestTimeout: A.timeout ?? 1000,
                connectionTimeout: A.timeout ?? 1000
            });
            return p0Q.retryWrapper(async () => {
                let W = V3A.createGetRequest(I);
                if (D) W.headers.Authorization = D;
                else if (G) W.headers.Authorization = (await c0Q.default.readFile(G)).toString();
                try {
                    let J = await Y.handle(W);
                    return V3A.getCredentials(J.response).then((X) => m0Q.setCredentialFeature(X, "CREDENTIALS_HTTP", "z"))
                } catch (J) {
                    throw new X3A.CredentialsProviderError(String(J), {
                        logger: A.logger
                    })
                }
            }, A.maxRetries ?? 3, A.timeout ?? 1000)
        };
    K3A.fromHttp = o0Q
});