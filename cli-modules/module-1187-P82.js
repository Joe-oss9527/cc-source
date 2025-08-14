var P82 = E((CE5, T82) => {
    var {
        create: iE4,
        defineProperty: O81,
        getOwnPropertyDescriptor: nE4,
        getOwnPropertyNames: aE4,
        getPrototypeOf: sE4
    } = Object, rE4 = Object.prototype.hasOwnProperty, lN1 = (A, B) => O81(A, "name", {
        value: B,
        configurable: !0
    }), oE4 = (A, B) => {
        for (var Q in B) O81(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, L82 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of aE4(B))
                if (!rE4.call(A, D) && D !== Q) O81(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = nE4(B, D)) || Z.enumerable
                })
        }
        return A
    }, Kr = (A, B, Q) => (Q = A != null ? iE4(sE4(A)) : {}, L82(B || !A || !A.__esModule ? O81(Q, "default", {
        value: A,
        enumerable: !0
    }) : Q, A)), tE4 = (A) => L82(O81({}, "__esModule", {
        value: !0
    }), A), M82 = {};
    oE4(M82, {
        credentialsTreatedAsExpired: () => O82,
        credentialsWillNeedRefresh: () => R82,
        defaultProvider: () => BU4
    });
    T82.exports = tE4(M82);
    var F50 = m60(),
        eE4 = G3(),
        og = Z9(),
        q82 = "AWS_EC2_METADATA_DISABLED",
        AU4 = lN1(async (A) => {
            let {
                ENV_CMDS_FULL_URI: B,
                ENV_CMDS_RELATIVE_URI: Q,
                fromContainerMetadata: Z,
                fromInstanceMetadata: D
            } = await Promise.resolve().then(() => Kr(TF()));
            if (process.env[Q] || process.env[B]) {
                A.logger?.debug("@aws-sdk/credential-provider-node - remoteProvider::fromHttp/fromContainerMetadata");
                let {
                    fromHttp: G
                } = await Promise.resolve().then(() => Kr(l60()));
                return og.chain(G(A), Z(A))
            }
            if (process.env[q82] && process.env[q82] !== "false") return async () => {
                throw new og.CredentialsProviderError("EC2 Instance Metadata Service access disabled", {
                    logger: A.logger
                })
            };
            return A.logger?.debug("@aws-sdk/credential-provider-node - remoteProvider::fromInstanceMetadata"), D(A)
        }, "remoteProvider"),
        N82 = !1,
        BU4 = lN1((A = {}) => og.memoize(og.chain(async () => {
            if (A.profile ?? process.env[eE4.ENV_PROFILE]) {
                if (process.env[F50.ENV_KEY] && process.env[F50.ENV_SECRET]) {
                    if (!N82)(A.logger?.warn && A.logger?.constructor?.name !== "NoOpLogger" ? A.logger.warn : console.warn)(`@aws-sdk/credential-provider-node - defaultProvider::fromEnv WARNING:
    Multiple credential sources detected: 
    Both AWS_PROFILE and the pair AWS_ACCESS_KEY_ID/AWS_SECRET_ACCESS_KEY static credentials are set.
    This SDK will proceed with the AWS_PROFILE value.
    
    However, a future version may change this behavior to prefer the ENV static credentials.
    Please ensure that your environment only sets either the AWS_PROFILE or the
    AWS_ACCESS_KEY_ID/AWS_SECRET_ACCESS_KEY pair.
`), N82 = !0
                }
                throw new og.CredentialsProviderError("AWS_PROFILE is set, skipping fromEnv provider.", {
                    logger: A.logger,
                    tryNextLink: !0
                })
            }
            return A.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::fromEnv"), F50.fromEnv(A)()
        }, async () => {
            A.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::fromSSO");
            let {
                ssoStartUrl: B,
                ssoAccountId: Q,
                ssoRegion: Z,
                ssoRoleName: D,
                ssoSession: G
            } = A;
            if (!B && !Q && !Z && !D && !G) throw new og.CredentialsProviderError("Skipping SSO provider in default chain (inputs do not include SSO fields).", {
                logger: A.logger
            });
            let {
                fromSSO: F
            } = await Promise.resolve().then(() => Kr(J80()));
            return F(A)()
        }, async () => {
            A.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::fromIni");
            let {
                fromIni: B
            } = await Promise.resolve().then(() => Kr($82()));
            return B(A)()
        }, async () => {
            A.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::fromProcess");
            let {
                fromProcess: B
            } = await Promise.resolve().then(() => Kr(e80()));
            return B(A)()
        }, async () => {
            A.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::fromTokenFile");
            let {
                fromTokenFile: B
            } = await Promise.resolve().then(() => Kr(Z50()));
            return B(A)()
        }, async () => {
            return A.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::remoteProvider"), (await AU4(A))()
        }, async () => {
            throw new og.CredentialsProviderError("Could not load credentials from any providers", {
                tryNextLink: !1,
                logger: A.logger
            })
        }), O82, R82), "defaultProvider"),
        R82 = lN1((A) => A?.expiration !== void 0, "credentialsWillNeedRefresh"),
        O82 = lN1((A) => A?.expiration !== void 0 && A.expiration.getTime() - Date.now() < 300000, "credentialsTreatedAsExpired")
});