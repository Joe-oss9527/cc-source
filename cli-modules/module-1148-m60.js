var m60 = E((zz5, zB2) => {
    var {
        defineProperty: NN1,
        getOwnPropertyDescriptor: GX4,
        getOwnPropertyNames: FX4
    } = Object, IX4 = Object.prototype.hasOwnProperty, YX4 = (A, B) => NN1(A, "name", {
        value: B,
        configurable: !0
    }), WX4 = (A, B) => {
        for (var Q in B) NN1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, JX4 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of FX4(B))
                if (!IX4.call(A, D) && D !== Q) NN1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = GX4(B, D)) || Z.enumerable
                })
        }
        return A
    }, XX4 = (A) => JX4(NN1({}, "__esModule", {
        value: !0
    }), A), WB2 = {};
    WX4(WB2, {
        ENV_ACCOUNT_ID: () => HB2,
        ENV_CREDENTIAL_SCOPE: () => CB2,
        ENV_EXPIRATION: () => KB2,
        ENV_KEY: () => JB2,
        ENV_SECRET: () => XB2,
        ENV_SESSION: () => VB2,
        fromEnv: () => CX4
    });
    zB2.exports = XX4(WB2);
    var VX4 = hz(),
        KX4 = Z9(),
        JB2 = "AWS_ACCESS_KEY_ID",
        XB2 = "AWS_SECRET_ACCESS_KEY",
        VB2 = "AWS_SESSION_TOKEN",
        KB2 = "AWS_CREDENTIAL_EXPIRATION",
        CB2 = "AWS_CREDENTIAL_SCOPE",
        HB2 = "AWS_ACCOUNT_ID",
        CX4 = YX4((A) => async () => {
            A?.logger?.debug("@aws-sdk/credential-provider-env - fromEnv");
            let B = process.env[JB2],
                Q = process.env[XB2],
                Z = process.env[VB2],
                D = process.env[KB2],
                G = process.env[CB2],
                F = process.env[HB2];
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
                return VX4.setCredentialFeature(I, "CREDENTIALS_ENV_VARS", "g"), I
            }
            throw new KX4.CredentialsProviderError("Unable to find environment variable credentials.", {
                logger: A?.logger
            })
        }, "fromEnv")
});