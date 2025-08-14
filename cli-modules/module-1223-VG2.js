var VG2 = E((JG2) => {
    Object.defineProperty(JG2, "__esModule", {
        value: !0
    });
    JG2.fromHttp = void 0;
    var BR4 = Bu(),
        QR4 = aw(),
        ZR4 = _3(),
        YG2 = Z9(),
        DR4 = BR4.__importDefault(W1("fs/promises")),
        GR4 = QG2(),
        WG2 = DG2(),
        FR4 = IG2(),
        IR4 = "AWS_CONTAINER_CREDENTIALS_RELATIVE_URI",
        YR4 = "http://169.254.170.2",
        WR4 = "AWS_CONTAINER_CREDENTIALS_FULL_URI",
        JR4 = "AWS_CONTAINER_AUTHORIZATION_TOKEN_FILE",
        XR4 = "AWS_CONTAINER_AUTHORIZATION_TOKEN",
        VR4 = (A = {}) => {
            A.logger?.debug("@aws-sdk/credential-provider-http - fromHttp");
            let B, Q = A.awsContainerCredentialsRelativeUri ?? process.env[IR4],
                Z = A.awsContainerCredentialsFullUri ?? process.env[WR4],
                D = A.awsContainerAuthorizationToken ?? process.env[XR4],
                G = A.awsContainerAuthorizationTokenFile ?? process.env[JR4],
                F = A.logger?.constructor?.name === "NoOpLogger" || !A.logger ? console.warn : A.logger.warn;
            if (Q && Z) F("@aws-sdk/credential-provider-http: you have set both awsContainerCredentialsRelativeUri and awsContainerCredentialsFullUri."), F("awsContainerCredentialsFullUri will take precedence.");
            if (D && G) F("@aws-sdk/credential-provider-http: you have set both awsContainerAuthorizationToken and awsContainerAuthorizationTokenFile."), F("awsContainerAuthorizationToken will take precedence.");
            if (Z) B = Z;
            else if (Q) B = `${YR4}${Q}`;
            else throw new YG2.CredentialsProviderError(`No HTTP credential provider host provided.
Set AWS_CONTAINER_CREDENTIALS_FULL_URI or AWS_CONTAINER_CREDENTIALS_RELATIVE_URI.`, {
                logger: A.logger
            });
            let I = new URL(B);
            GR4.checkUrl(I, A.logger);
            let Y = new ZR4.NodeHttpHandler({
                requestTimeout: A.timeout ?? 1000,
                connectionTimeout: A.timeout ?? 1000
            });
            return FR4.retryWrapper(async () => {
                let W = WG2.createGetRequest(I);
                if (D) W.headers.Authorization = D;
                else if (G) W.headers.Authorization = (await DR4.default.readFile(G)).toString();
                try {
                    let J = await Y.handle(W);
                    return WG2.getCredentials(J.response).then((X) => QR4.setCredentialFeature(X, "CREDENTIALS_HTTP", "z"))
                } catch (J) {
                    throw new YG2.CredentialsProviderError(String(J), {
                        logger: A.logger
                    })
                }
            }, A.maxRetries ?? 3, A.timeout ?? 1000)
        };
    JG2.fromHttp = VR4
});