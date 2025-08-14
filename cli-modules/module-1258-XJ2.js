var XJ2 = E((jw5, JJ2) => {
    var {
        create: wy4,
        defineProperty: a81,
        getOwnPropertyDescriptor: $y4,
        getOwnPropertyNames: qy4,
        getPrototypeOf: Ny4
    } = Object, Ly4 = Object.prototype.hasOwnProperty, rL1 = (A, B) => a81(A, "name", {
        value: B,
        configurable: !0
    }), My4 = (A, B) => {
        for (var Q in B) a81(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, FJ2 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of qy4(B))
                if (!Ly4.call(A, D) && D !== Q) a81(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = $y4(B, D)) || Z.enumerable
                })
        }
        return A
    }, sr = (A, B, Q) => (Q = A != null ? wy4(Ny4(A)) : {}, FJ2(B || !A || !A.__esModule ? a81(Q, "default", {
        value: A,
        enumerable: !0
    }) : Q, A)), Ry4 = (A) => FJ2(a81({}, "__esModule", {
        value: !0
    }), A), IJ2 = {};
    My4(IJ2, {
        credentialsTreatedAsExpired: () => WJ2,
        credentialsWillNeedRefresh: () => YJ2,
        defaultProvider: () => Py4
    });
    JJ2.exports = Ry4(IJ2);
    var GZ0 = u30(),
        Oy4 = G3(),
        Wu = Z9(),
        DJ2 = "AWS_EC2_METADATA_DISABLED",
        Ty4 = rL1(async (A) => {
            let {
                ENV_CMDS_FULL_URI: B,
                ENV_CMDS_RELATIVE_URI: Q,
                fromContainerMetadata: Z,
                fromInstanceMetadata: D
            } = await Promise.resolve().then(() => sr(TF()));
            if (process.env[Q] || process.env[B]) {
                A.logger?.debug("@aws-sdk/credential-provider-node - remoteProvider::fromHttp/fromContainerMetadata");
                let {
                    fromHttp: G
                } = await Promise.resolve().then(() => sr(c30()));
                return Wu.chain(G(A), Z(A))
            }
            if (process.env[DJ2] && process.env[DJ2] !== "false") return async () => {
                throw new Wu.CredentialsProviderError("EC2 Instance Metadata Service access disabled", {
                    logger: A.logger
                })
            };
            return A.logger?.debug("@aws-sdk/credential-provider-node - remoteProvider::fromInstanceMetadata"), D(A)
        }, "remoteProvider"),
        GJ2 = !1,
        Py4 = rL1((A = {}) => Wu.memoize(Wu.chain(async () => {
            if (A.profile ?? process.env[Oy4.ENV_PROFILE]) {
                if (process.env[GZ0.ENV_KEY] && process.env[GZ0.ENV_SECRET]) {
                    if (!GJ2)(A.logger?.warn && A.logger?.constructor?.name !== "NoOpLogger" ? A.logger.warn : console.warn)(`@aws-sdk/credential-provider-node - defaultProvider::fromEnv WARNING:
    Multiple credential sources detected: 
    Both AWS_PROFILE and the pair AWS_ACCESS_KEY_ID/AWS_SECRET_ACCESS_KEY static credentials are set.
    This SDK will proceed with the AWS_PROFILE value.
    
    However, a future version may change this behavior to prefer the ENV static credentials.
    Please ensure that your environment only sets either the AWS_PROFILE or the
    AWS_ACCESS_KEY_ID/AWS_SECRET_ACCESS_KEY pair.
`), GJ2 = !0
                }
                throw new Wu.CredentialsProviderError("AWS_PROFILE is set, skipping fromEnv provider.", {
                    logger: A.logger,
                    tryNextLink: !0
                })
            }
            return A.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::fromEnv"), GZ0.fromEnv(A)()
        }, async () => {
            A.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::fromSSO");
            let {
                ssoStartUrl: B,
                ssoAccountId: Q,
                ssoRegion: Z,
                ssoRoleName: D,
                ssoSession: G
            } = A;
            if (!B && !Q && !Z && !D && !G) throw new Wu.CredentialsProviderError("Skipping SSO provider in default chain (inputs do not include SSO fields).", {
                logger: A.logger
            });
            let {
                fromSSO: F
            } = await Promise.resolve().then(() => sr(W70()));
            return F(A)()
        }, async () => {
            A.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::fromIni");
            let {
                fromIni: B
            } = await Promise.resolve().then(() => sr(ZJ2()));
            return B(A)()
        }, async () => {
            A.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::fromProcess");
            let {
                fromProcess: B
            } = await Promise.resolve().then(() => sr(t70()));
            return B(A)()
        }, async () => {
            A.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::fromTokenFile");
            let {
                fromTokenFile: B
            } = await Promise.resolve().then(() => sr(QZ0()));
            return B(A)()
        }, async () => {
            return A.logger?.debug("@aws-sdk/credential-provider-node - defaultProvider::remoteProvider"), (await Ty4(A))()
        }, async () => {
            throw new Wu.CredentialsProviderError("Could not load credentials from any providers", {
                tryNextLink: !1,
                logger: A.logger
            })
        }), WJ2, YJ2), "defaultProvider"),
        YJ2 = rL1((A) => A?.expiration !== void 0, "credentialsWillNeedRefresh"),
        WJ2 = rL1((A) => A?.expiration !== void 0 && A.expiration.getTime() - Date.now() < 300000, "credentialsTreatedAsExpired")
});