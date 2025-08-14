var lo1 = E((o25, PJA) => {
    var {
        defineProperty: iH1,
        getOwnPropertyDescriptor: jGQ,
        getOwnPropertyNames: yGQ
    } = Object, kGQ = Object.prototype.hasOwnProperty, _GQ = (A, B) => iH1(A, "name", {
        value: B,
        configurable: !0
    }), xGQ = (A, B) => {
        for (var Q in B) iH1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, vGQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of yGQ(B))
                if (!kGQ.call(A, D) && D !== Q) iH1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = jGQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, bGQ = (A) => vGQ(iH1({}, "__esModule", {
        value: !0
    }), A), qJA = {};
    xGQ(qJA, {
        ENV_ACCOUNT_ID: () => TJA,
        ENV_CREDENTIAL_SCOPE: () => OJA,
        ENV_EXPIRATION: () => RJA,
        ENV_KEY: () => NJA,
        ENV_SECRET: () => LJA,
        ENV_SESSION: () => MJA,
        fromEnv: () => gGQ
    });
    PJA.exports = bGQ(qJA);
    var fGQ = jN(),
        hGQ = Z9(),
        NJA = "AWS_ACCESS_KEY_ID",
        LJA = "AWS_SECRET_ACCESS_KEY",
        MJA = "AWS_SESSION_TOKEN",
        RJA = "AWS_CREDENTIAL_EXPIRATION",
        OJA = "AWS_CREDENTIAL_SCOPE",
        TJA = "AWS_ACCOUNT_ID",
        gGQ = _GQ((A) => async () => {
            A?.logger?.debug("@aws-sdk/credential-provider-env - fromEnv");
            let B = process.env[NJA],
                Q = process.env[LJA],
                Z = process.env[MJA],
                D = process.env[RJA],
                G = process.env[OJA],
                F = process.env[TJA];
            if (B && Q) {
                let I = {
                    accessKeyId: B,
                    secretAccessKey: Q,
                    ...Z && {
                        sessionToken: Z
                    },
                    ...D && {
                        expiration: new Date(D)
                    },
                    ...G && {
                        credentialScope: G
                    },
                    ...F && {
                        accountId: F
                    }
                };
                return fGQ.setCredentialFeature(I, "CREDENTIALS_ENV_VARS", "g"), I
            }
            throw new hGQ.CredentialsProviderError("Unable to find environment variable credentials.", {
                logger: A?.logger
            })
        }, "fromEnv")
});