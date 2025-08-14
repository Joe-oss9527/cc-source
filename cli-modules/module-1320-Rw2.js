var Rw2 = E((eq5, Mw2) => {
    var {
        create: Rc4,
        defineProperty: V51,
        getOwnPropertyDescriptor: Oc4,
        getOwnPropertyNames: Tc4,
        getPrototypeOf: Pc4
    } = Object, Sc4 = Object.prototype.hasOwnProperty, WP = (A, B) => V51(A, "name", {
        value: B,
        configurable: !0
    }), jc4 = (A, B) => {
        for (var Q in B) V51(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, $w2 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Tc4(B))
                if (!Sc4.call(A, D) && D !== Q) V51(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Oc4(B, D)) || Z.enumerable
                })
        }
        return A
    }, qw2 = (A, B, Q) => (Q = A != null ? Rc4(Pc4(A)) : {}, $w2(B || !A || !A.__esModule ? V51(Q, "default", {
        value: A,
        enumerable: !0
    }) : Q, A)), yc4 = (A) => $w2(V51({}, "__esModule", {
        value: !0
    }), A), Nw2 = {};
    jc4(Nw2, {
        fromEnvSigningName: () => xc4,
        fromSso: () => Lw2,
        fromStatic: () => mc4,
        nodeProvider: () => dc4
    });
    Mw2.exports = yc4(Nw2);
    var kc4 = ZE(),
        _c4 = cZ0(),
        jC = Z9(),
        xc4 = WP(({
            logger: A,
            signingName: B
        } = {}) => async () => {
            if (A?.debug?.("@aws-sdk/token-providers - fromEnvSigningName"), !B) throw new jC.TokenProviderError("Please pass 'signingName' to compute environment variable key", {
                logger: A
            });
            let Q = _c4.getBearerTokenEnvKey(B);
            if (!(Q in process.env)) throw new jC.TokenProviderError(`Token not present in '${Q}' environment variable`, {
                logger: A
            });
            let Z = {
                token: process.env[Q]
            };
            return kc4.setTokenFeature(Z, "BEARER_SERVICE_ENV_VARS", "3"), Z
        }, "fromEnvSigningName"),
        vc4 = 300000,
        YG0 = "To refresh this SSO session run 'aws sso login' with the corresponding profile.",
        bc4 = WP(async (A, B = {}) => {
            let {
                SSOOIDCClient: Q
            } = await Promise.resolve().then(() => qw2(IG0()));
            return new Q(Object.assign({}, B.clientConfig ?? {}, {
                region: A ?? B.clientConfig?.region,
                logger: B.clientConfig?.logger ?? B.parentClientConfig?.logger
            }))
        }, "getSsoOidcClient"),
        fc4 = WP(async (A, B, Q = {}) => {
            let {
                CreateTokenCommand: Z
            } = await Promise.resolve().then(() => qw2(IG0()));
            return (await bc4(B, Q)).send(new Z({
                clientId: A.clientId,
                clientSecret: A.clientSecret,
                refreshToken: A.refreshToken,
                grantType: "refresh_token"
            }))
        }, "getNewSsoOidcToken"),
        Uw2 = WP((A) => {
            if (A.expiration && A.expiration.getTime() < Date.now()) throw new jC.TokenProviderError(`Token is expired. ${YG0}`, !1)
        }, "validateTokenExpiry"),
        Uu = WP((A, B, Q = !1) => {
            if (typeof B === "undefined") throw new jC.TokenProviderError(`Value not present for '${A}' in SSO Token${Q?". Cannot refresh":""}. ${YG0}`, !1)
        }, "validateTokenKey"),
        X51 = G3(),
        hc4 = W1("fs"),
        {
            writeFile: gc4
        } = hc4.promises,
        uc4 = WP((A, B) => {
            let Q = X51.getSSOTokenFilepath(A),
                Z = JSON.stringify(B, null, 2);
            return gc4(Q, Z)
        }, "writeSSOTokenToFile"),
        ww2 = new Date(0),
        Lw2 = WP((A = {}) => async ({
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
            let Z = await X51.parseKnownFiles(Q),
                D = X51.getProfileName({
                    profile: Q.profile ?? B?.profile
                }),
                G = Z[D];
            if (!G) throw new jC.TokenProviderError(`Profile '${D}' could not be found in shared credentials file.`, !1);
            else if (!G.sso_session) throw new jC.TokenProviderError(`Profile '${D}' is missing required property 'sso_session'.`);
            let F = G.sso_session,
                Y = (await X51.loadSsoSessionData(Q))[F];
            if (!Y) throw new jC.TokenProviderError(`Sso session '${F}' could not be found in shared credentials file.`, !1);
            for (let H of ["sso_start_url", "sso_region"])
                if (!Y[H]) throw new jC.TokenProviderError(`Sso session '${F}' is missing required property '${H}'.`, !1);
            let {
                sso_start_url: W,
                sso_region: J
            } = Y, X;
            try {
                X = await X51.getSSOTokenFromFile(F)
            } catch (H) {
                throw new jC.TokenProviderError(`The SSO session token associated with profile=${D} was not found or is invalid. ${YG0}`, !1)
            }
            Uu("accessToken", X.accessToken), Uu("expiresAt", X.expiresAt);
            let {
                accessToken: V,
                expiresAt: K
            } = X, C = {
                token: V,
                expiration: new Date(K)
            };
            if (C.expiration.getTime() - Date.now() > vc4) return C;
            if (Date.now() - ww2.getTime() < 30000) return Uw2(C), C;
            Uu("clientId", X.clientId, !0), Uu("clientSecret", X.clientSecret, !0), Uu("refreshToken", X.refreshToken, !0);
            try {
                ww2.setTime(Date.now());
                let H = await fc4(X, J, Q);
                Uu("accessToken", H.accessToken), Uu("expiresIn", H.expiresIn);
                let z = new Date(Date.now() + H.expiresIn * 1000);
                try {
                    await uc4(F, {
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
                return Uw2(C), C
            }
        }, "fromSso"),
        mc4 = WP(({
            token: A,
            logger: B
        }) => async () => {
            if (B?.debug("@aws-sdk/token-providers - fromStatic"), !A || !A.token) throw new jC.TokenProviderError("Please pass a valid token to fromStatic", !1);
            return A
        }, "fromStatic"),
        dc4 = WP((A = {}) => jC.memoize(jC.chain(Lw2(A), async () => {
            throw new jC.TokenProviderError("Could not load token from any providers", !1)
        }), (B) => B.expiration !== void 0 && B.expiration.getTime() - Date.now() < 300000, (B) => B.expiration !== void 0), "nodeProvider")
});