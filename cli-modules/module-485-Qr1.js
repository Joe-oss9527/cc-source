var Qr1 = E((WA5, JDA) => {
    var {
        create: S9Q,
        defineProperty: f91,
        getOwnPropertyDescriptor: j9Q,
        getOwnPropertyNames: y9Q,
        getPrototypeOf: k9Q
    } = Object, _9Q = Object.prototype.hasOwnProperty, bO = (A, B) => f91(A, "name", {
        value: B,
        configurable: !0
    }), x9Q = (A, B) => {
        for (var Q in B) f91(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, FDA = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of y9Q(B))
                if (!_9Q.call(A, D) && D !== Q) f91(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = j9Q(B, D)) || Z.enumerable
                })
        }
        return A
    }, IDA = (A, B, Q) => (Q = A != null ? S9Q(k9Q(A)) : {}, FDA(B || !A || !A.__esModule ? f91(Q, "default", {
        value: A,
        enumerable: !0
    }) : Q, A)), v9Q = (A) => FDA(f91({}, "__esModule", {
        value: !0
    }), A), YDA = {};
    x9Q(YDA, {
        fromEnvSigningName: () => h9Q,
        fromSso: () => WDA,
        fromStatic: () => p9Q,
        nodeProvider: () => i9Q
    });
    JDA.exports = v9Q(YDA);
    var b9Q = Ww(),
        f9Q = Ea1(),
        nK = Z9(),
        h9Q = bO(({
            logger: A,
            signingName: B
        } = {}) => async () => {
            if (A?.debug?.("@aws-sdk/token-providers - fromEnvSigningName"), !B) throw new nK.TokenProviderError("Please pass 'signingName' to compute environment variable key", {
                logger: A
            });
            let Q = f9Q.getBearerTokenEnvKey(B);
            if (!(Q in process.env)) throw new nK.TokenProviderError(`Token not present in '${Q}' environment variable`, {
                logger: A
            });
            let Z = {
                token: process.env[Q]
            };
            return b9Q.setTokenFeature(Z, "BEARER_SERVICE_ENV_VARS", "3"), Z
        }, "fromEnvSigningName"),
        g9Q = 300000,
        Br1 = "To refresh this SSO session run 'aws sso login' with the corresponding profile.",
        u9Q = bO(async (A, B = {}) => {
            let {
                SSOOIDCClient: Q
            } = await Promise.resolve().then(() => IDA(Ar1()));
            return new Q(Object.assign({}, B.clientConfig ?? {}, {
                region: A ?? B.clientConfig?.region,
                logger: B.clientConfig?.logger ?? B.parentClientConfig?.logger
            }))
        }, "getSsoOidcClient"),
        m9Q = bO(async (A, B, Q = {}) => {
            let {
                CreateTokenCommand: Z
            } = await Promise.resolve().then(() => IDA(Ar1()));
            return (await u9Q(B, Q)).send(new Z({
                clientId: A.clientId,
                clientSecret: A.clientSecret,
                refreshToken: A.refreshToken,
                grantType: "refresh_token"
            }))
        }, "getNewSsoOidcToken"),
        DDA = bO((A) => {
            if (A.expiration && A.expiration.getTime() < Date.now()) throw new nK.TokenProviderError(`Token is expired. ${Br1}`, !1)
        }, "validateTokenExpiry"),
        Ph = bO((A, B, Q = !1) => {
            if (typeof B === "undefined") throw new nK.TokenProviderError(`Value not present for '${A}' in SSO Token${Q?". Cannot refresh":""}. ${Br1}`, !1)
        }, "validateTokenKey"),
        b91 = G3(),
        d9Q = W1("fs"),
        {
            writeFile: c9Q
        } = d9Q.promises,
        l9Q = bO((A, B) => {
            let Q = b91.getSSOTokenFilepath(A),
                Z = JSON.stringify(B, null, 2);
            return c9Q(Q, Z)
        }, "writeSSOTokenToFile"),
        GDA = new Date(0),
        WDA = bO((A = {}) => async ({
            callerClientConfig: B
        } = {}) => {
            let Q = {
                ...A,
                parentClientConfig: {
                    ...B,
                    ...A.parentClientConfig
                }
            };
            Q.logger?.debug("@aws-sdk/token-providers - fromSso");
            let Z = await b91.parseKnownFiles(Q),
                D = b91.getProfileName({
                    profile: Q.profile ?? B?.profile
                }),
                G = Z[D];
            if (!G) throw new nK.TokenProviderError(`Profile '${D}' could not be found in shared credentials file.`, !1);
            else if (!G.sso_session) throw new nK.TokenProviderError(`Profile '${D}' is missing required property 'sso_session'.`);
            let F = G.sso_session,
                Y = (await b91.loadSsoSessionData(Q))[F];
            if (!Y) throw new nK.TokenProviderError(`Sso session '${F}' could not be found in shared credentials file.`, !1);
            for (let H of ["sso_start_url", "sso_region"])
                if (!Y[H]) throw new nK.TokenProviderError(`Sso session '${F}' is missing required property '${H}'.`, !1);
            let {
                sso_start_url: W,
                sso_region: J
            } = Y, X;
            try {
                X = await b91.getSSOTokenFromFile(F)
            } catch (H) {
                throw new nK.TokenProviderError(`The SSO session token associated with profile=${D} was not found or is invalid. ${Br1}`, !1)
            }
            Ph("accessToken", X.accessToken), Ph("expiresAt", X.expiresAt);
            let {
                accessToken: V,
                expiresAt: K
            } = X, C = {
                token: V,
                expiration: new Date(K)
            };
            if (C.expiration.getTime() - Date.now() > g9Q) return C;
            if (Date.now() - GDA.getTime() < 30000) return DDA(C), C;
            Ph("clientId", X.clientId, !0), Ph("clientSecret", X.clientSecret, !0), Ph("refreshToken", X.refreshToken, !0);
            try {
                GDA.setTime(Date.now());
                let H = await m9Q(X, J, Q);
                Ph("accessToken", H.accessToken), Ph("expiresIn", H.expiresIn);
                let z = new Date(Date.now() + H.expiresIn * 1000);
                try {
                    await l9Q(F, {
                        ...X,
                        accessToken: H.accessToken,
                        expiresAt: z.toISOString(),
                        refreshToken: H.refreshToken
                    })
                } catch ($) {}
                return {
                    token: H.accessToken,
                    expiration: z
                }
            } catch (H) {
                return DDA(C), C
            }
        }, "fromSso"),
        p9Q = bO(({
            token: A,
            logger: B
        }) => async () => {
            if (B?.debug("@aws-sdk/token-providers - fromStatic"), !A || !A.token) throw new nK.TokenProviderError("Please pass a valid token to fromStatic", !1);
            return A
        }, "fromStatic"),
        i9Q = bO((A = {}) => nK.memoize(nK.chain(WDA(A), async () => {
            throw new nK.TokenProviderError("Could not load token from any providers", !1)
        }), (B) => B.expiration !== void 0 && B.expiration.getTime() - Date.now() < 300000, (B) => B.expiration !== void 0), "nodeProvider")
});