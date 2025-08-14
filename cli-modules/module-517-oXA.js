var oXA = E((sXA) => {
    Object.defineProperty(sXA, "__esModule", {
        value: !0
    });
    sXA.fromHttp = void 0;
    var kIQ = ZXA(),
        _IQ = jN(),
        xIQ = _3(),
        nXA = Z9(),
        vIQ = kIQ.__importDefault(W1("fs/promises")),
        bIQ = FXA(),
        aXA = cXA(),
        fIQ = iXA(),
        hIQ = "AWS_CONTAINER_CREDENTIALS_RELATIVE_URI",
        gIQ = "http://169.254.170.2",
        uIQ = "AWS_CONTAINER_CREDENTIALS_FULL_URI",
        mIQ = "AWS_CONTAINER_AUTHORIZATION_TOKEN_FILE",
        dIQ = "AWS_CONTAINER_AUTHORIZATION_TOKEN",
        cIQ = (A = {}) => {
            A.logger?.debug("@aws-sdk/credential-provider-http - fromHttp");
            let B, Q = A.awsContainerCredentialsRelativeUri ?? process.env[hIQ],
                Z = A.awsContainerCredentialsFullUri ?? process.env[uIQ],
                D = A.awsContainerAuthorizationToken ?? process.env[dIQ],
                G = A.awsContainerAuthorizationTokenFile ?? process.env[mIQ],
                F = A.logger?.constructor?.name === "NoOpLogger" || !A.logger ? console.warn : A.logger.warn;
            if (Q && Z) F("@aws-sdk/credential-provider-http: you have set both awsContainerCredentialsRelativeUri and awsContainerCredentialsFullUri."), F("awsContainerCredentialsFullUri will take precedence.");
            if (D && G) F("@aws-sdk/credential-provider-http: you have set both awsContainerAuthorizationToken and awsContainerAuthorizationTokenFile."), F("awsContainerAuthorizationToken will take precedence.");
            if (Z) B = Z;
            else if (Q) B = `${gIQ}${Q}`;
            else throw new nXA.CredentialsProviderError(`No HTTP credential provider host provided.
Set AWS_CONTAINER_CREDENTIALS_FULL_URI or AWS_CONTAINER_CREDENTIALS_RELATIVE_URI.`, {
                logger: A.logger
            });
            let I = new URL(B);
            bIQ.checkUrl(I, A.logger);
            let Y = new xIQ.NodeHttpHandler({
                requestTimeout: A.timeout ?? 1000,
                connectionTimeout: A.timeout ?? 1000
            });
            return fIQ.retryWrapper(async () => {
                let W = aXA.createGetRequest(I);
                if (D) W.headers.Authorization = D;
                else if (G) W.headers.Authorization = (await vIQ.default.readFile(G)).toString();
                try {
                    let J = await Y.handle(W);
                    return aXA.getCredentials(J.response).then((X) => _IQ.setCredentialFeature(X, "CREDENTIALS_HTTP", "z"))
                } catch (J) {
                    throw new nXA.CredentialsProviderError(String(J), {
                        logger: A.logger
                    })
                }
            }, A.maxRetries ?? 3, A.timeout ?? 1000)
        };
    sXA.fromHttp = cIQ
});