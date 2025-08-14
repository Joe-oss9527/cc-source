var V42 = E((nz5, X42) => {
    var {
        create: xC4,
        defineProperty: $81,
        getOwnPropertyDescriptor: vC4,
        getOwnPropertyNames: bC4,
        getPrototypeOf: fC4
    } = Object, hC4 = Object.prototype.hasOwnProperty, yT = (A, B) => $81(A, "name", {
        value: B,
        configurable: !0
    }), gC4 = (A, B) => {
        for (var Q in B) $81(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, I42 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of bC4(B))
                if (!hC4.call(A, D) && D !== Q) $81(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = vC4(B, D)) || Z.enumerable
                })
        }
        return A
    }, Y42 = (A, B, Q) => (Q = A != null ? xC4(fC4(A)) : {}, I42(B || !A || !A.__esModule ? $81(Q, "default", {
        value: A,
        enumerable: !0
    }) : Q, A)), uC4 = (A) => I42($81({}, "__esModule", {
        value: !0
    }), A), W42 = {};
    gC4(W42, {
        fromEnvSigningName: () => cC4,
        fromSso: () => J42,
        fromStatic: () => rC4,
        nodeProvider: () => oC4
    });
    X42.exports = uC4(W42);
    var mC4 = hz(),
        dC4 = E60(),
        wC = Z9(),
        cC4 = yT(({
            logger: A,
            signingName: B
        } = {}) => async () => {
            if (A?.debug?.("@aws-sdk/token-providers - fromEnvSigningName"), !B) throw new wC.TokenProviderError("Please pass 'signingName' to compute environment variable key", {
                logger: A
            });
            let Q = dC4.getBearerTokenEnvKey(B);
            if (!(Q in process.env)) throw new wC.TokenProviderError(`Token not present in '${Q}' environment variable`, {
                logger: A
            });
            let Z = {
                token: process.env[Q]
            };
            return mC4.setTokenFeature(Z, "BEARER_SERVICE_ENV_VARS", "3"), Z
        }, "fromEnvSigningName"),
        lC4 = 300000,
        Y80 = "To refresh this SSO session run 'aws sso login' with the corresponding profile.",
        pC4 = yT(async (A, B = {}) => {
            let {
                SSOOIDCClient: Q
            } = await Promise.resolve().then(() => Y42(I80()));
            return new Q(Object.assign({}, B.clientConfig ?? {}, {
                region: A ?? B.clientConfig?.region,
                logger: B.clientConfig?.logger ?? B.parentClientConfig?.logger
            }))
        }, "getSsoOidcClient"),
        iC4 = yT(async (A, B, Q = {}) => {
            let {
                CreateTokenCommand: Z
            } = await Promise.resolve().then(() => Y42(I80()));
            return (await pC4(B, Q)).send(new Z({
                clientId: A.clientId,
                clientSecret: A.clientSecret,
                refreshToken: A.refreshToken,
                grantType: "refresh_token"
            }))
        }, "getNewSsoOidcToken"),
        G42 = yT((A) => {
            if (A.expiration && A.expiration.getTime() < Date.now()) throw new wC.TokenProviderError(`Token is expired. ${Y80}`, !1)
        }, "validateTokenExpiry"),
        sg = yT((A, B, Q = !1) => {
            if (typeof B === "undefined") throw new wC.TokenProviderError(`Value not present for '${A}' in SSO Token${Q?". Cannot refresh":""}. ${Y80}`, !1)
        }, "validateTokenKey"),
        w81 = G3(),
        nC4 = W1("fs"),
        {
            writeFile: aC4
        } = nC4.promises,
        sC4 = yT((A, B) => {
            let Q = w81.getSSOTokenFilepath(A),
                Z = JSON.stringify(B, null, 2);
            return aC4(Q, Z)
        }, "writeSSOTokenToFile"),
        F42 = new Date(0),
        J42 = yT((A = {}) => async ({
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
            let Z = await w81.parseKnownFiles(Q),
                D = w81.getProfileName({
                    profile: Q.profile ?? B?.profile
                }),
                G = Z[D];
            if (!G) throw new wC.TokenProviderError(`Profile '${D}' could not be found in shared credentials file.`, !1);
            else if (!G.sso_session) throw new wC.TokenProviderError(`Profile '${D}' is missing required property 'sso_session'.`);
            let F = G.sso_session,
                Y = (await w81.loadSsoSessionData(Q))[F];
            if (!Y) throw new wC.TokenProviderError(`Sso session '${F}' could not be found in shared credentials file.`, !1);
            for (let H of ["sso_start_url", "sso_region"])
                if (!Y[H]) throw new wC.TokenProviderError(`Sso session '${F}' is missing required property '${H}'.`, !1);
            let {
                sso_start_url: W,
                sso_region: J
            } = Y, X;
            try {
                X = await w81.getSSOTokenFromFile(F)
            } catch (H) {
                throw new wC.TokenProviderError(`The SSO session token associated with profile=${D} was not found or is invalid. ${Y80}`, !1)
            }
            sg("accessToken", X.accessToken), sg("expiresAt", X.expiresAt);
            let {
                accessToken: V,
                expiresAt: K
            } = X, C = {
                token: V,
                expiration: new Date(K)
            };
            if (C.expiration.getTime() - Date.now() > lC4) return C;
            if (Date.now() - F42.getTime() < 30000) return G42(C), C;
            sg("clientId", X.clientId, !0), sg("clientSecret", X.clientSecret, !0), sg("refreshToken", X.refreshToken, !0);
            try {
                F42.setTime(Date.now());
                let H = await iC4(X, J, Q);
                sg("accessToken", H.accessToken), sg("expiresIn", H.expiresIn);
                let z = new Date(Date.now() + H.expiresIn * 1000);
                try {
                    await sC4(F, {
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
                return G42(C), C
            }
        }, "fromSso"),
        rC4 = yT(({
            token: A,
            logger: B
        }) => async () => {
            if (B?.debug("@aws-sdk/token-providers - fromStatic"), !A || !A.token) throw new wC.TokenProviderError("Please pass a valid token to fromStatic", !1);
            return A
        }, "fromStatic"),
        oC4 = yT((A = {}) => wC.memoize(wC.chain(J42(A), async () => {
            throw new wC.TokenProviderError("Could not load token from any providers", !1)
        }), (B) => B.expiration !== void 0 && B.expiration.getTime() - Date.now() < 300000, (B) => B.expiration !== void 0), "nodeProvider")
});