var I$2 = E((IN5, F$2) => {
    var {
        create: bl4,
        defineProperty: E51,
        getOwnPropertyDescriptor: fl4,
        getOwnPropertyNames: hl4,
        getPrototypeOf: gl4
    } = Object, ul4 = Object.prototype.hasOwnProperty, YR1 = (A, B) => E51(A, "name", {
        value: B,
        configurable: !0
    }), ml4 = (A, B) => {
        for (var Q in B) E51(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Q$2 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of hl4(B))
                if (!ul4.call(A, D) && D !== Q) E51(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = fl4(B, D)) || Z.enumerable
                })
        }
        return A
    }, $o = (A, B, Q) => (Q = A != null ? bl4(gl4(A)) : {}, Q$2(B || !A || !A.__esModule ? E51(Q, "default", {
        value: A,
        enumerable: !0
    }) : Q, A)), dl4 = (A) => Q$2(E51({}, "__esModule", {
        value: !0
    }), A), Z$2 = {};
    ml4(Z$2, {
        credentialsTreatedAsExpired: () => G$2,
        credentialsWillNeedRefresh: () => D$2,
        defaultProvider: () => pl4
    });
    F$2.exports = dl4(Z$2);
    var zG0 = XM1(),
        cl4 = G3(),
        wu = Z9(),
        A$2 = "AWS_EC2_METADATA_DISABLED",
        ll4 = YR1(async (A) => {
            let {
                ENV_CMDS_FULL_URI: B,
                ENV_CMDS_RELATIVE_URI: Q,
                fromContainerMetadata: Z,
                fromInstanceMetadata: D
            } = await Promise.resolve().then(() => $o(TF()));
            if (process.env[Q] || process.env[B]) {
                A.logger?.debug("@aws-sdk/credential-provider-node - remoteProvider::fromHttp/fromContainerMetadata");
                let {
                    fromHttp: G
                } = await Promise.resolve().then(() => $o(WM1()));
                return wu.chain(G(A), Z(A))
            }
            if (process.env[A$2] && process.env[A$2] !== "false") return async () => {
                throw new wu.CredentialsProviderError("EC2 Instance Metadata Service access disabled", {
                    logger: A.logger
                })
            };
            return A.logger?.debug("@aws-sdk/credential-provider-node - remoteProvider::fromInstanceMetadata"), D(A)
        }, "remoteProvider"),
        B$2 = !1,
        pl4 = YR1((A = {}) => wu.memoize(wu.chain(async () => {
            if (A.profile ?? process.env[cl4.ENV_PROFILE]) {
                if (process.env[zG0.ENV_KEY] && process.env[zG0.ENV_SECRET]) {
                    if (!B$2)(A.logger?.warn && A.logger?.constructor?.name !== "NoOpLogger" ? A.logger.warn : console.warn)(`@aws-sdk/credential-provider-node - defaultProvider::fromEnv WARNING:
    Multiple credential sources detected: 
    Both AWS_PROFILE and the pair AWS_ACCESS_KEY_ID/AWS_SECRET_ACCESS_KEY static credentials are set.
    This SDK will proceed with the AWS_PROFILE value.
    
    However, a future version may change this behavior to prefer the ENV static credentials.
    Please ensure that your environment only sets either the AWS_PROFILE or the
    AWS_ACCESS_KEY_ID/AWS_SECRET_ACCESS_KEY pair.
`), B$2 = !0
                }
                throw new wu.CredentialsProviderError("AWS_PROFILE is set, skipping fromEnv provider.", {
                    logger: A.logger,
                    tryNextLink: !0
                })
            }
            return A.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::fromEnv"), zG0.fromEnv(A)()
        }, async () => {
            A.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::fromSSO");
            let {
                ssoStartUrl: B,
                ssoAccountId: Q,
                ssoRegion: Z,
                ssoRoleName: D,
                ssoSession: G
            } = A;
            if (!B && !Q && !Z && !D && !G) throw new wu.CredentialsProviderError("Skipping SSO provider in default chain (inputs do not include SSO fields).", {
                logger: A.logger
            });
            let {
                fromSSO: F
            } = await Promise.resolve().then(() => $o(FR1()));
            return F(A)()
        }, async () => {
            A.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::fromIni");
            let {
                fromIni: B
            } = await Promise.resolve().then(() => $o(HG0()));
            return B(A)()
        }, async () => {
            A.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::fromProcess");
            let {
                fromProcess: B
            } = await Promise.resolve().then(() => $o(pM1()));
            return B(A)()
        }, async () => {
            A.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::fromTokenFile");
            let {
                fromTokenFile: B
            } = await Promise.resolve().then(() => $o(C51()));
            return B(A)()
        }, async () => {
            return A.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::remoteProvider"), (await ll4(A))()
        }, async () => {
            throw new wu.CredentialsProviderError("Could not load credentials from any providers", {
                tryNextLink: !1,
                logger: A.logger
            })
        }), G$2, D$2), "defaultProvider"),
        D$2 = YR1((A) => A?.expiration !== void 0, "credentialsWillNeedRefresh"),
        G$2 = YR1((A) => A?.expiration !== void 0 && A.expiration.getTime() - Date.now() < 300000, "credentialsTreatedAsExpired")
});