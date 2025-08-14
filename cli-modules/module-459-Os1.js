var Os1 = E((T05, c5A) => {
    var {
        defineProperty: GH1,
        getOwnPropertyDescriptor: b1Q,
        getOwnPropertyNames: f1Q
    } = Object, h1Q = Object.prototype.hasOwnProperty, g1Q = (A, B) => GH1(A, "name", {
        value: B,
        configurable: !0
    }), u1Q = (A, B) => {
        for (var Q in B) GH1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, m1Q = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of f1Q(B))
                if (!h1Q.call(A, D) && D !== Q) GH1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = b1Q(B, D)) || Z.enumerable
                })
        }
        return A
    }, d1Q = (A) => m1Q(GH1({}, "__esModule", {
        value: !0
    }), A), b5A = {};
    u1Q(b5A, {
        ENV_ACCOUNT_ID: () => d5A,
        ENV_CREDENTIAL_SCOPE: () => m5A,
        ENV_EXPIRATION: () => u5A,
        ENV_KEY: () => f5A,
        ENV_SECRET: () => h5A,
        ENV_SESSION: () => g5A,
        fromEnv: () => p1Q
    });
    c5A.exports = d1Q(b5A);
    var c1Q = Ww(),
        l1Q = Z9(),
        f5A = "AWS_ACCESS_KEY_ID",
        h5A = "AWS_SECRET_ACCESS_KEY",
        g5A = "AWS_SESSION_TOKEN",
        u5A = "AWS_CREDENTIAL_EXPIRATION",
        m5A = "AWS_CREDENTIAL_SCOPE",
        d5A = "AWS_ACCOUNT_ID",
        p1Q = g1Q((A) => async () => {
            A?.logger?.debug("@aws-sdk/credential-provider-env - fromEnv");
            let B = process.env[f5A],
                Q = process.env[h5A],
                Z = process.env[g5A],
                D = process.env[u5A],
                G = process.env[m5A],
                F = process.env[d5A];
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
                return c1Q.setCredentialFeature(I, "CREDENTIALS_ENV_VARS", "g"), I
            }
            throw new l1Q.CredentialsProviderError("Unable to find environment variable credentials.", {
                logger: A?.logger
            })
        }, "fromEnv")
});