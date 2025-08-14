var sI2 = E((Ww5, aI2) => {
    var {
        create: IP4,
        defineProperty: d81,
        getOwnPropertyDescriptor: YP4,
        getOwnPropertyNames: WP4,
        getPrototypeOf: JP4
    } = Object, XP4 = Object.prototype.hasOwnProperty, oT = (A, B) => d81(A, "name", {
        value: B,
        configurable: !0
    }), VP4 = (A, B) => {
        for (var Q in B) d81(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, lI2 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of WP4(B))
                if (!XP4.call(A, D) && D !== Q) d81(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = YP4(B, D)) || Z.enumerable
                })
        }
        return A
    }, pI2 = (A, B, Q) => (Q = A != null ? IP4(JP4(A)) : {}, lI2(B || !A || !A.__esModule ? d81(Q, "default", {
        value: A,
        enumerable: !0
    }) : Q, A)), KP4 = (A) => lI2(d81({}, "__esModule", {
        value: !0
    }), A), iI2 = {};
    VP4(iI2, {
        fromEnvSigningName: () => zP4,
        fromSso: () => nI2,
        fromStatic: () => LP4,
        nodeProvider: () => MP4
    });
    aI2.exports = KP4(iI2);
    var CP4 = aw(),
        HP4 = z30(),
        LC = Z9(),
        zP4 = oT(({
            logger: A,
            signingName: B
        } = {}) => async () => {
            if (A?.debug?.("@aws-sdk/token-providers - fromEnvSigningName"), !B) throw new LC.TokenProviderError("Please pass 'signingName' to compute environment variable key", {
                logger: A
            });
            let Q = HP4.getBearerTokenEnvKey(B);
            if (!(Q in process.env)) throw new LC.TokenProviderError(`Token not present in '${Q}' environment variable`, {
                logger: A
            });
            let Z = {
                token: process.env[Q]
            };
            return CP4.setTokenFeature(Z, "BEARER_SERVICE_ENV_VARS", "3"), Z
        }, "fromEnvSigningName"),
        EP4 = 300000,
        I70 = "To refresh this SSO session run 'aws sso login' with the corresponding profile.",
        UP4 = oT(async (A, B = {}) => {
            let {
                SSOOIDCClient: Q
            } = await Promise.resolve().then(() => pI2(F70()));
            return new Q(Object.assign({}, B.clientConfig ?? {}, {
                region: A ?? B.clientConfig?.region,
                logger: B.clientConfig?.logger ?? B.parentClientConfig?.logger
            }))
        }, "getSsoOidcClient"),
        wP4 = oT(async (A, B, Q = {}) => {
            let {
                CreateTokenCommand: Z
            } = await Promise.resolve().then(() => pI2(F70()));
            return (await UP4(B, Q)).send(new Z({
                clientId: A.clientId,
                clientSecret: A.clientSecret,
                refreshToken: A.refreshToken,
                grantType: "refresh_token"
            }))
        }, "getNewSsoOidcToken"),
        dI2 = oT((A) => {
            if (A.expiration && A.expiration.getTime() < Date.now()) throw new LC.TokenProviderError(`Token is expired. ${I70}`, !1)
        }, "validateTokenExpiry"),
        Iu = oT((A, B, Q = !1) => {
            if (typeof B === "undefined") throw new LC.TokenProviderError(`Value not present for '${A}' in SSO Token${Q?". Cannot refresh":""}. ${I70}`, !1)
        }, "validateTokenKey"),
        m81 = G3(),
        $P4 = W1("fs"),
        {
            writeFile: qP4
        } = $P4.promises,
        NP4 = oT((A, B) => {
            let Q = m81.getSSOTokenFilepath(A),
                Z = JSON.stringify(B, null, 2);
            return qP4(Q, Z)
        }, "writeSSOTokenToFile"),
        cI2 = new Date(0),
        nI2 = oT((A = {}) => async ({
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
            let Z = await m81.parseKnownFiles(Q),
                D = m81.getProfileName({
                    profile: Q.profile ?? B?.profile
                }),
                G = Z[D];
            if (!G) throw new LC.TokenProviderError(`Profile '${D}' could not be found in shared credentials file.`, !1);
            else if (!G.sso_session) throw new LC.TokenProviderError(`Profile '${D}' is missing required property 'sso_session'.`);
            let F = G.sso_session,
                Y = (await m81.loadSsoSessionData(Q))[F];
            if (!Y) throw new LC.TokenProviderError(`Sso session '${F}' could not be found in shared credentials file.`, !1);
            for (let H of ["sso_start_url", "sso_region"])
                if (!Y[H]) throw new LC.TokenProviderError(`Sso session '${F}' is missing required property '${H}'.`, !1);
            let {
                sso_start_url: W,
                sso_region: J
            } = Y, X;
            try {
                X = await m81.getSSOTokenFromFile(F)
            } catch (H) {
                throw new LC.TokenProviderError(`The SSO session token associated with profile=${D} was not found or is invalid. ${I70}`, !1)
            }
            Iu("accessToken", X.accessToken), Iu("expiresAt", X.expiresAt);
            let {
                accessToken: V,
                expiresAt: K
            } = X, C = {
                token: V,
                expiration: new Date(K)
            };
            if (C.expiration.getTime() - Date.now() > EP4) return C;
            if (Date.now() - cI2.getTime() < 30000) return dI2(C), C;
            Iu("clientId", X.clientId, !0), Iu("clientSecret", X.clientSecret, !0), Iu("refreshToken", X.refreshToken, !0);
            try {
                cI2.setTime(Date.now());
                let H = await wP4(X, J, Q);
                Iu("accessToken", H.accessToken), Iu("expiresIn", H.expiresIn);
                let z = new Date(Date.now() + H.expiresIn * 1000);
                try {
                    await NP4(F, {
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
                return dI2(C), C
            }
        }, "fromSso"),
        LP4 = oT(({
            token: A,
            logger: B
        }) => async () => {
            if (B?.debug("@aws-sdk/token-providers - fromStatic"), !A || !A.token) throw new LC.TokenProviderError("Please pass a valid token to fromStatic", !1);
            return A
        }, "fromStatic"),
        MP4 = oT((A = {}) => LC.memoize(LC.chain(nI2(A), async () => {
            throw new LC.TokenProviderError("Could not load token from any providers", !1)
        }), (B) => B.expiration !== void 0 && B.expiration.getTime() - Date.now() < 300000, (B) => B.expiration !== void 0), "nodeProvider")
});