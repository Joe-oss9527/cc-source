var OFA = E((jA5, RFA) => {
    var {
        create: m6Q,
        defineProperty: c91,
        getOwnPropertyDescriptor: d6Q,
        getOwnPropertyNames: c6Q,
        getPrototypeOf: l6Q
    } = Object, p6Q = Object.prototype.hasOwnProperty, kH1 = (A, B) => c91(A, "name", {
        value: B,
        configurable: !0
    }), i6Q = (A, B) => {
        for (var Q in B) c91(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, qFA = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of c6Q(B))
                if (!p6Q.call(A, D) && D !== Q) c91(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = d6Q(B, D)) || Z.enumerable
                })
        }
        return A
    }, Ei = (A, B, Q) => (Q = A != null ? m6Q(l6Q(A)) : {}, qFA(B || !A || !A.__esModule ? c91(Q, "default", {
        value: A,
        enumerable: !0
    }) : Q, A)), n6Q = (A) => qFA(c91({}, "__esModule", {
        value: !0
    }), A), NFA = {};
    i6Q(NFA, {
        credentialsTreatedAsExpired: () => MFA,
        credentialsWillNeedRefresh: () => LFA,
        defaultProvider: () => r6Q
    });
    RFA.exports = n6Q(NFA);
    var Ao1 = Os1(),
        a6Q = G3(),
        jh = Z9(),
        wFA = "AWS_EC2_METADATA_DISABLED",
        s6Q = kH1(async (A) => {
            let {
                ENV_CMDS_FULL_URI: B,
                ENV_CMDS_RELATIVE_URI: Q,
                fromContainerMetadata: Z,
                fromInstanceMetadata: D
            } = await Promise.resolve().then(() => Ei(TF()));
            if (process.env[Q] || process.env[B]) {
                A.logger?.debug("@aws-sdk/credential-provider-node - remoteProvider::fromHttp/fromContainerMetadata");
                let {
                    fromHttp: G
                } = await Promise.resolve().then(() => Ei(xs1()));
                return jh.chain(G(A), Z(A))
            }
            if (process.env[wFA] && process.env[wFA] !== "false") return async () => {
                throw new jh.CredentialsProviderError("EC2 Instance Metadata Service access disabled", {
                    logger: A.logger
                })
            };
            return A.logger?.debug("@aws-sdk/credential-provider-node - remoteProvider::fromInstanceMetadata"), D(A)
        }, "remoteProvider"),
        $FA = !1,
        r6Q = kH1((A = {}) => jh.memoize(jh.chain(async () => {
            if (A.profile ?? process.env[a6Q.ENV_PROFILE]) {
                if (process.env[Ao1.ENV_KEY] && process.env[Ao1.ENV_SECRET]) {
                    if (!$FA)(A.logger?.warn && A.logger?.constructor?.name !== "NoOpLogger" ? A.logger.warn : console.warn)(`@aws-sdk/credential-provider-node - defaultProvider::fromEnv WARNING:
    Multiple credential sources detected: 
    Both AWS_PROFILE and the pair AWS_ACCESS_KEY_ID/AWS_SECRET_ACCESS_KEY static credentials are set.
    This SDK will proceed with the AWS_PROFILE value.
    
    However, a future version may change this behavior to prefer the ENV static credentials.
    Please ensure that your environment only sets either the AWS_PROFILE or the
    AWS_ACCESS_KEY_ID/AWS_SECRET_ACCESS_KEY pair.
`), $FA = !0
                }
                throw new jh.CredentialsProviderError("AWS_PROFILE is set, skipping fromEnv provider.", {
                    logger: A.logger,
                    tryNextLink: !0
                })
            }
            return A.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::fromEnv"), Ao1.fromEnv(A)()
        }, async () => {
            A.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::fromSSO");
            let {
                ssoStartUrl: B,
                ssoAccountId: Q,
                ssoRegion: Z,
                ssoRoleName: D,
                ssoSession: G
            } = A;
            if (!B && !Q && !Z && !D && !G) throw new jh.CredentialsProviderError("Skipping SSO provider in default chain (inputs do not include SSO fields).", {
                logger: A.logger
            });
            let {
                fromSSO: F
            } = await Promise.resolve().then(() => Ei(Dr1()));
            return F(A)()
        }, async () => {
            A.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::fromIni");
            let {
                fromIni: B
            } = await Promise.resolve().then(() => Ei(UFA()));
            return B(A)()
        }, async () => {
            A.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::fromProcess");
            let {
                fromProcess: B
            } = await Promise.resolve().then(() => Ei(nr1()));
            return B(A)()
        }, async () => {
            A.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::fromTokenFile");
            let {
                fromTokenFile: B
            } = await Promise.resolve().then(() => Ei(or1()));
            return B(A)()
        }, async () => {
            return A.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::remoteProvider"), (await s6Q(A))()
        }, async () => {
            throw new jh.CredentialsProviderError("Could not load credentials from any providers", {
                tryNextLink: !1,
                logger: A.logger
            })
        }), MFA, LFA), "defaultProvider"),
        LFA = kH1((A) => A?.expiration !== void 0, "credentialsWillNeedRefresh"),
        MFA = kH1((A) => A?.expiration !== void 0 && A.expiration.getTime() - Date.now() < 300000, "credentialsTreatedAsExpired")
});