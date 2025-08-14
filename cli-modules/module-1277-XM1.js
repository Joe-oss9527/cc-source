var XM1 = E((j$5, BK2) => {
    var {
        defineProperty: JM1,
        getOwnPropertyDescriptor: qv4,
        getOwnPropertyNames: Nv4
    } = Object, Lv4 = Object.prototype.hasOwnProperty, Mv4 = (A, B) => JM1(A, "name", {
        value: B,
        configurable: !0
    }), Rv4 = (A, B) => {
        for (var Q in B) JM1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Ov4 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Nv4(B))
                if (!Lv4.call(A, D) && D !== Q) JM1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = qv4(B, D)) || Z.enumerable
                })
        }
        return A
    }, Tv4 = (A) => Ov4(JM1({}, "__esModule", {
        value: !0
    }), A), aV2 = {};
    Rv4(aV2, {
        ENV_ACCOUNT_ID: () => AK2,
        ENV_CREDENTIAL_SCOPE: () => eV2,
        ENV_EXPIRATION: () => tV2,
        ENV_KEY: () => sV2,
        ENV_SECRET: () => rV2,
        ENV_SESSION: () => oV2,
        fromEnv: () => jv4
    });
    BK2.exports = Tv4(aV2);
    var Pv4 = ZE(),
        Sv4 = Z9(),
        sV2 = "AWS_ACCESS_KEY_ID",
        rV2 = "AWS_SECRET_ACCESS_KEY",
        oV2 = "AWS_SESSION_TOKEN",
        tV2 = "AWS_CREDENTIAL_EXPIRATION",
        eV2 = "AWS_CREDENTIAL_SCOPE",
        AK2 = "AWS_ACCOUNT_ID",
        jv4 = Mv4((A) => async () => {
            A?.logger?.debug("@aws-sdk/credential-provider-env - fromEnv");
            let B = process.env[sV2],
                Q = process.env[rV2],
                Z = process.env[oV2],
                D = process.env[tV2],
                G = process.env[eV2],
                F = process.env[AK2];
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
                return Pv4.setCredentialFeature(I, "CREDENTIALS_ENV_VARS", "g"), I
            }
            throw new Sv4.CredentialsProviderError("Unable to find environment variable credentials.", {
                logger: A?.logger
            })
        }, "fromEnv")
});