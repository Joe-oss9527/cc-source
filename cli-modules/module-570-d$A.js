var d$A = E((GQ5, m$A) => {
    var {
        create: SwQ,
        defineProperty: NQ1,
        getOwnPropertyDescriptor: jwQ,
        getOwnPropertyNames: ywQ,
        getPrototypeOf: kwQ
    } = Object, _wQ = Object.prototype.hasOwnProperty, cy = (A, B) => NQ1(A, "name", {
        value: B,
        configurable: !0
    }), xwQ = (A, B) => {
        for (var Q in B) NQ1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, f$A = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of ywQ(B))
                if (!_wQ.call(A, D) && D !== Q) NQ1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = jwQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, h$A = (A, B, Q) => (Q = A != null ? SwQ(kwQ(A)) : {}, f$A(B || !A || !A.__esModule ? NQ1(Q, "default", {
        value: A,
        enumerable: !0
    }) : Q, A)), vwQ = (A) => f$A(NQ1({}, "__esModule", {
        value: !0
    }), A), g$A = {};
    xwQ(g$A, {
        fromSso: () => u$A,
        fromStatic: () => dwQ,
        nodeProvider: () => cwQ
    });
    m$A.exports = vwQ(g$A);
    var bwQ = 300000,
        fe1 = "To refresh this SSO session run 'aws sso login' with the corresponding profile.",
        fwQ = cy(async (A, B = {}) => {
            let {
                SSOOIDCClient: Q
            } = await Promise.resolve().then(() => h$A(be1()));
            return new Q(Object.assign({}, B.clientConfig ?? {}, {
                region: A ?? B.clientConfig?.region,
                logger: B.clientConfig?.logger ?? B.parentClientConfig?.logger
            }))
        }, "getSsoOidcClient"),
        hwQ = cy(async (A, B, Q = {}) => {
            let {
                CreateTokenCommand: Z
            } = await Promise.resolve().then(() => h$A(be1()));
            return (await fwQ(B, Q)).send(new Z({
                clientId: A.clientId,
                clientSecret: A.clientSecret,
                refreshToken: A.refreshToken,
                grantType: "refresh_token"
            }))
        }, "getNewSsoOidcToken"),
        Uw = Z9(),
        v$A = cy((A) => {
            if (A.expiration && A.expiration.getTime() < Date.now()) throw new Uw.TokenProviderError(`Token is expired. ${fe1}`, !1)
        }, "validateTokenExpiry"),
        fh = cy((A, B, Q = !1) => {
            if (typeof B === "undefined") throw new Uw.TokenProviderError(`Value not present for '${A}' in SSO Token${Q?". Cannot refresh":""}. ${fe1}`, !1)
        }, "validateTokenKey"),
        qQ1 = G3(),
        gwQ = W1("fs"),
        {
            writeFile: uwQ
        } = gwQ.promises,
        mwQ = cy((A, B) => {
            let Q = qQ1.getSSOTokenFilepath(A),
                Z = JSON.stringify(B, null, 2);
            return uwQ(Q, Z)
        }, "writeSSOTokenToFile"),
        b$A = new Date(0),
        u$A = cy((A = {}) => async ({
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
            let Z = await qQ1.parseKnownFiles(Q),
                D = qQ1.getProfileName({
                    profile: Q.profile ?? B?.profile
                }),
                G = Z[D];
            if (!G) throw new Uw.TokenProviderError(`Profile '${D}' could not be found in shared credentials file.`, !1);
            else if (!G.sso_session) throw new Uw.TokenProviderError(`Profile '${D}' is missing required property 'sso_session'.`);
            let F = G.sso_session,
                Y = (await qQ1.loadSsoSessionData(Q))[F];
            if (!Y) throw new Uw.TokenProviderError(`Sso session '${F}' could not be found in shared credentials file.`, !1);
            for (let H of ["sso_start_url", "sso_region"])
                if (!Y[H]) throw new Uw.TokenProviderError(`Sso session '${F}' is missing required property '${H}'.`, !1);
            let {
                sso_start_url: W,
                sso_region: J
            } = Y, X;
            try {
                X = await qQ1.getSSOTokenFromFile(F)
            } catch (H) {
                throw new Uw.TokenProviderError(`The SSO session token associated with profile=${D} was not found or is invalid. ${fe1}`, !1)
            }
            fh("accessToken", X.accessToken), fh("expiresAt", X.expiresAt);
            let {
                accessToken: V,
                expiresAt: K
            } = X, C = {
                token: V,
                expiration: new Date(K)
            };
            if (C.expiration.getTime() - Date.now() > bwQ) return C;
            if (Date.now() - b$A.getTime() < 30000) return v$A(C), C;
            fh("clientId", X.clientId, !0), fh("clientSecret", X.clientSecret, !0), fh("refreshToken", X.refreshToken, !0);
            try {
                b$A.setTime(Date.now());
                let H = await hwQ(X, J, Q);
                fh("accessToken", H.accessToken), fh("expiresIn", H.expiresIn);
                let z = new Date(Date.now() + H.expiresIn * 1000);
                try {
                    await mwQ(F, {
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
                return v$A(C), C
            }
        }, "fromSso"),
        dwQ = cy(({
            token: A,
            logger: B
        }) => async () => {
            if (B?.debug("@aws-sdk/token-providers - fromStatic"), !A || !A.token) throw new Uw.TokenProviderError("Please pass a valid token to fromStatic", !1);
            return A
        }, "fromStatic"),
        cwQ = cy((A = {}) => Uw.memoize(Uw.chain(u$A(A), async () => {
            throw new Uw.TokenProviderError("Could not load token from any providers", !1)
        }), (B) => B.expiration !== void 0 && B.expiration.getTime() - Date.now() < 300000, (B) => B.expiration !== void 0), "nodeProvider")
});