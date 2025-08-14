var v10 = E((OQ5, DLA) => {
    var {
        create: hNQ,
        defineProperty: PQ1,
        getOwnPropertyDescriptor: gNQ,
        getOwnPropertyNames: uNQ,
        getPrototypeOf: mNQ
    } = Object, dNQ = Object.prototype.hasOwnProperty, PE1 = (A, B) => PQ1(A, "name", {
        value: B,
        configurable: !0
    }), cNQ = (A, B) => {
        for (var Q in B) PQ1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, ALA = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of uNQ(B))
                if (!dNQ.call(A, D) && D !== Q) PQ1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = gNQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, Fn = (A, B, Q) => (Q = A != null ? hNQ(mNQ(A)) : {}, ALA(B || !A || !A.__esModule ? PQ1(Q, "default", {
        value: A,
        enumerable: !0
    }) : Q, A)), lNQ = (A) => ALA(PQ1({}, "__esModule", {
        value: !0
    }), A), BLA = {};
    cNQ(BLA, {
        credentialsTreatedAsExpired: () => ZLA,
        credentialsWillNeedRefresh: () => QLA,
        defaultProvider: () => nNQ
    });
    DLA.exports = lNQ(BLA);
    var x10 = lo1(),
        pNQ = G3(),
        hh = Z9(),
        tNA = "AWS_EC2_METADATA_DISABLED",
        iNQ = PE1(async (A) => {
            let {
                ENV_CMDS_FULL_URI: B,
                ENV_CMDS_RELATIVE_URI: Q,
                fromContainerMetadata: Z,
                fromInstanceMetadata: D
            } = await Promise.resolve().then(() => Fn(TF()));
            if (process.env[Q] || process.env[B]) {
                A.logger?.debug("@aws-sdk/credential-provider-node - remoteProvider::fromHttp/fromContainerMetadata");
                let {
                    fromHttp: G
                } = await Promise.resolve().then(() => Fn(It1()));
                return hh.chain(G(A), Z(A))
            }
            if (process.env[tNA] && process.env[tNA] !== "false") return async () => {
                throw new hh.CredentialsProviderError("EC2 Instance Metadata Service access disabled", {
                    logger: A.logger
                })
            };
            return A.logger?.debug("@aws-sdk/credential-provider-node - remoteProvider::fromInstanceMetadata"), D(A)
        }, "remoteProvider"),
        eNA = !1,
        nNQ = PE1((A = {}) => hh.memoize(hh.chain(async () => {
            if (A.profile ?? process.env[pNQ.ENV_PROFILE]) {
                if (process.env[x10.ENV_KEY] && process.env[x10.ENV_SECRET]) {
                    if (!eNA)(A.logger?.warn && A.logger?.constructor?.name !== "NoOpLogger" ? A.logger.warn : console.warn)(`@aws-sdk/credential-provider-node - defaultProvider::fromEnv WARNING:
    Multiple credential sources detected: 
    Both AWS_PROFILE and the pair AWS_ACCESS_KEY_ID/AWS_SECRET_ACCESS_KEY static credentials are set.
    This SDK will proceed with the AWS_PROFILE value.
    
    However, a future version may change this behavior to prefer the ENV static credentials.
    Please ensure that your environment only sets either the AWS_PROFILE or the
    AWS_ACCESS_KEY_ID/AWS_SECRET_ACCESS_KEY pair.
`), eNA = !0
                }
                throw new hh.CredentialsProviderError("AWS_PROFILE is set, skipping fromEnv provider.", {
                    logger: A.logger,
                    tryNextLink: !0
                })
            }
            return A.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::fromEnv"), x10.fromEnv(A)()
        }, async () => {
            A.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::fromSSO");
            let {
                ssoStartUrl: B,
                ssoAccountId: Q,
                ssoRegion: Z,
                ssoRoleName: D,
                ssoSession: G
            } = A;
            if (!B && !Q && !Z && !D && !G) throw new hh.CredentialsProviderError("Skipping SSO provider in default chain (inputs do not include SSO fields).", {
                logger: A.logger
            });
            let {
                fromSSO: F
            } = await Promise.resolve().then(() => Fn(ge1()));
            return F(A)()
        }, async () => {
            A.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::fromIni");
            let {
                fromIni: B
            } = await Promise.resolve().then(() => Fn(oNA()));
            return B(A)()
        }, async () => {
            A.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::fromProcess");
            let {
                fromProcess: B
            } = await Promise.resolve().then(() => Fn(T10()));
            return B(A)()
        }, async () => {
            A.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::fromTokenFile");
            let {
                fromTokenFile: B
            } = await Promise.resolve().then(() => Fn(y10()));
            return B(A)()
        }, async () => {
            return A.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::remoteProvider"), (await iNQ(A))()
        }, async () => {
            throw new hh.CredentialsProviderError("Could not load credentials from any providers", {
                tryNextLink: !1,
                logger: A.logger
            })
        }), ZLA, QLA), "defaultProvider"),
        QLA = PE1((A) => A?.expiration !== void 0, "credentialsWillNeedRefresh"),
        ZLA = PE1((A) => A?.expiration !== void 0 && A.expiration.getTime() - Date.now() < 300000, "credentialsTreatedAsExpired")
});