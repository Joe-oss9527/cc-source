var u30 = E((kU5, eD2) => {
    var {
        defineProperty: PL1,
        getOwnPropertyDescriptor: kM4,
        getOwnPropertyNames: _M4
    } = Object, xM4 = Object.prototype.hasOwnProperty, vM4 = (A, B) => PL1(A, "name", {
        value: B,
        configurable: !0
    }), bM4 = (A, B) => {
        for (var Q in B) PL1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, fM4 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of _M4(B))
                if (!xM4.call(A, D) && D !== Q) PL1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = kM4(B, D)) || Z.enumerable
                })
        }
        return A
    }, hM4 = (A) => fM4(PL1({}, "__esModule", {
        value: !0
    }), A), iD2 = {};
    bM4(iD2, {
        ENV_ACCOUNT_ID: () => tD2,
        ENV_CREDENTIAL_SCOPE: () => oD2,
        ENV_EXPIRATION: () => rD2,
        ENV_KEY: () => nD2,
        ENV_SECRET: () => aD2,
        ENV_SESSION: () => sD2,
        fromEnv: () => mM4
    });
    eD2.exports = hM4(iD2);
    var gM4 = aw(),
        uM4 = Z9(),
        nD2 = "AWS_ACCESS_KEY_ID",
        aD2 = "AWS_SECRET_ACCESS_KEY",
        sD2 = "AWS_SESSION_TOKEN",
        rD2 = "AWS_CREDENTIAL_EXPIRATION",
        oD2 = "AWS_CREDENTIAL_SCOPE",
        tD2 = "AWS_ACCOUNT_ID",
        mM4 = vM4((A) => async () => {
            A?.logger?.debug("@aws-sdk/credential-provider-env - fromEnv");
            let B = process.env[nD2],
                Q = process.env[aD2],
                Z = process.env[sD2],
                D = process.env[rD2],
                G = process.env[oD2],
                F = process.env[tD2];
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
                return gM4.setCredentialFeature(I, "CREDENTIALS_ENV_VARS", "g"), I
            }
            throw new uM4.CredentialsProviderError("Unable to find environment variable credentials.", {
                logger: A?.logger
            })
        }, "fromEnv")
});