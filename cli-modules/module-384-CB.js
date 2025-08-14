var CB = E((Xe8, q2A) => {
    var {
        defineProperty: eK1,
        getOwnPropertyDescriptor: Xd9,
        getOwnPropertyNames: Vd9
    } = Object, Kd9 = Object.prototype.hasOwnProperty, GZ = (A, B) => eK1(A, "name", {
        value: B,
        configurable: !0
    }), Cd9 = (A, B) => {
        for (var Q in B) eK1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Hd9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Vd9(B))
                if (!Kd9.call(A, D) && D !== Q) eK1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Xd9(B, D)) || Z.enumerable
                })
        }
        return A
    }, zd9 = (A) => Hd9(eK1({}, "__esModule", {
        value: !0
    }), A), W2A = {};
    Cd9(W2A, {
        DefaultIdentityProviderConfig: () => Sd9,
        EXPIRATION_MS: () => w2A,
        HttpApiKeyAuthSigner: () => jd9,
        HttpBearerAuthSigner: () => yd9,
        NoAuthSigner: () => kd9,
        createIsIdentityExpiredFunction: () => U2A,
        createPaginator: () => z2A,
        doesIdentityRequireRefresh: () => $2A,
        getHttpAuthSchemeEndpointRuleSetPlugin: () => wd9,
        getHttpAuthSchemePlugin: () => qd9,
        getHttpSigningPlugin: () => Md9,
        getSmithyContext: () => Ed9,
        httpAuthSchemeEndpointRuleSetMiddlewareOptions: () => V2A,
        httpAuthSchemeMiddleware: () => sn1,
        httpAuthSchemeMiddlewareOptions: () => K2A,
        httpSigningMiddleware: () => C2A,
        httpSigningMiddlewareOptions: () => H2A,
        isIdentityExpired: () => _d9,
        memoizeIdentityProvider: () => xd9,
        normalizeProvider: () => Rd9,
        requestBuilder: () => Pd9.requestBuilder,
        setFeature: () => E2A
    });
    q2A.exports = zd9(W2A);
    var tK1 = Fn1(),
        Ed9 = GZ((A) => A[tK1.SMITHY_CONTEXT_KEY] || (A[tK1.SMITHY_CONTEXT_KEY] = {}), "getSmithyContext"),
        J2A = C5(),
        Ud9 = GZ((A, B) => {
            if (!B || B.length === 0) return A;
            let Q = [];
            for (let Z of B)
                for (let D of A)
                    if (D.schemeId.split("#")[1] === Z) Q.push(D);
            for (let Z of A)
                if (!Q.find(({
                        schemeId: D
                    }) => D === Z.schemeId)) Q.push(Z);
            return Q
        }, "resolveAuthOptions");

    function X2A(A) {
        let B = new Map;
        for (let Q of A) B.set(Q.schemeId, Q);
        return B
    }
    GZ(X2A, "convertHttpAuthSchemesToMap");
    var sn1 = GZ((A, B) => (Q, Z) => async (D) => {
            let G = A.httpAuthSchemeProvider(await B.httpAuthSchemeParametersProvider(A, Z, D.input)),
                F = A.authSchemePreference ? await A.authSchemePreference() : [],
                I = Ud9(G, F),
                Y = X2A(A.httpAuthSchemes),
                W = J2A.getSmithyContext(Z),
                J = [];
            for (let X of I) {
                let V = Y.get(X.schemeId);
                if (!V) {
                    J.push(`HttpAuthScheme \`${X.schemeId}\` was not enabled for this service.`);
                    continue
                }
                let K = V.identityProvider(await B.identityProviderConfigProvider(A));
                if (!K) {
                    J.push(`HttpAuthScheme \`${X.schemeId}\` did not have an IdentityProvider configured.`);
                    continue
                }
                let {
                    identityProperties: C = {},
                    signingProperties: H = {}
                } = X.propertiesExtractor?.(A, Z) || {};
                X.identityProperties = Object.assign(X.identityProperties || {}, C), X.signingProperties = Object.assign(X.signingProperties || {}, H), W.selectedHttpAuthScheme = {
                    httpAuthOption: X,
                    identity: await K(X.identityProperties),
                    signer: V.signer
                };
                break
            }
            if (!W.selectedHttpAuthScheme) throw new Error(J.join(`
`));
            return Q(D)
        }, "httpAuthSchemeMiddleware"),
        V2A = {
            step: "serialize",
            tags: ["HTTP_AUTH_SCHEME"],
            name: "httpAuthSchemeMiddleware",
            override: !0,
            relation: "before",
            toMiddleware: "endpointV2Middleware"
        },
        wd9 = GZ((A, {
            httpAuthSchemeParametersProvider: B,
            identityProviderConfigProvider: Q
        }) => ({
            applyToStack: (Z) => {
                Z.addRelativeTo(sn1(A, {
                    httpAuthSchemeParametersProvider: B,
                    identityProviderConfigProvider: Q
                }), V2A)
            }
        }), "getHttpAuthSchemeEndpointRuleSetPlugin"),
        $d9 = y3(),
        K2A = {
            step: "serialize",
            tags: ["HTTP_AUTH_SCHEME"],
            name: "httpAuthSchemeMiddleware",
            override: !0,
            relation: "before",
            toMiddleware: $d9.serializerMiddlewareOption.name
        },
        qd9 = GZ((A, {
            httpAuthSchemeParametersProvider: B,
            identityProviderConfigProvider: Q
        }) => ({
            applyToStack: (Z) => {
                Z.addRelativeTo(sn1(A, {
                    httpAuthSchemeParametersProvider: B,
                    identityProviderConfigProvider: Q
                }), K2A)
            }
        }), "getHttpAuthSchemePlugin"),
        rn1 = Ch(),
        Nd9 = GZ((A) => (B) => {
            throw B
        }, "defaultErrorHandler"),
        Ld9 = GZ((A, B) => {}, "defaultSuccessHandler"),
        C2A = GZ((A) => (B, Q) => async (Z) => {
            if (!rn1.HttpRequest.isInstance(Z.request)) return B(Z);
            let G = J2A.getSmithyContext(Q).selectedHttpAuthScheme;
            if (!G) throw new Error("No HttpAuthScheme was selected: unable to sign request");
            let {
                httpAuthOption: {
                    signingProperties: F = {}
                },
                identity: I,
                signer: Y
            } = G, W = await B({
                ...Z,
                request: await Y.sign(Z.request, I, F)
            }).catch((Y.errorHandler || Nd9)(F));
            return (Y.successHandler || Ld9)(W.response, F), W
        }, "httpSigningMiddleware"),
        H2A = {
            step: "finalizeRequest",
            tags: ["HTTP_SIGNING"],
            name: "httpSigningMiddleware",
            aliases: ["apiKeyMiddleware", "tokenMiddleware", "awsAuthMiddleware"],
            override: !0,
            relation: "after",
            toMiddleware: "retryMiddleware"
        },
        Md9 = GZ((A) => ({
            applyToStack: (B) => {
                B.addRelativeTo(C2A(A), H2A)
            }
        }), "getHttpSigningPlugin"),
        Rd9 = GZ((A) => {
            if (typeof A === "function") return A;
            let B = Promise.resolve(A);
            return () => B
        }, "normalizeProvider"),
        Od9 = GZ(async (A, B, Q, Z = (G) => G, ...D) => {
            let G = new A(Q);
            return G = Z(G) ?? G, await B.send(G, ...D)
        }, "makePagedClientRequest");

    function z2A(A, B, Q, Z, D) {
        return GZ(async function* G(F, I, ...Y) {
            let W = I,
                J = F.startingToken ?? W[Q],
                X = !0,
                V;
            while (X) {
                if (W[Q] = J, D) W[D] = W[D] ?? F.pageSize;
                if (F.client instanceof A) V = await Od9(B, F.client, I, F.withCommand, ...Y);
                else throw new Error(`Invalid client, expected instance of ${A.name}`);
                yield V;
                let K = J;
                J = Td9(V, Z), X = !!(J && (!F.stopOnSameToken || J !== K))
            }
            return
        }, "paginateOperation")
    }
    GZ(z2A, "createPaginator");
    var Td9 = GZ((A, B) => {
            let Q = A,
                Z = B.split(".");
            for (let D of Z) {
                if (!Q || typeof Q !== "object") return;
                Q = Q[D]
            }
            return Q
        }, "get"),
        Pd9 = T6();

    function E2A(A, B, Q) {
        if (!A.__smithy_context) A.__smithy_context = {
            features: {}
        };
        else if (!A.__smithy_context.features) A.__smithy_context.features = {};
        A.__smithy_context.features[B] = Q
    }
    GZ(E2A, "setFeature");
    var Sd9 = class {
            constructor(A) {
                this.authSchemes = new Map;
                for (let [B, Q] of Object.entries(A))
                    if (Q !== void 0) this.authSchemes.set(B, Q)
            }
            static {
                GZ(this, "DefaultIdentityProviderConfig")
            }
            getIdentityProvider(A) {
                return this.authSchemes.get(A)
            }
        },
        jd9 = class {
            static {
                GZ(this, "HttpApiKeyAuthSigner")
            }
            async sign(A, B, Q) {
                if (!Q) throw new Error("request could not be signed with `apiKey` since the `name` and `in` signer properties are missing");
                if (!Q.name) throw new Error("request could not be signed with `apiKey` since the `name` signer property is missing");
                if (!Q.in) throw new Error("request could not be signed with `apiKey` since the `in` signer property is missing");
                if (!B.apiKey) throw new Error("request could not be signed with `apiKey` since the `apiKey` is not defined");
                let Z = rn1.HttpRequest.clone(A);
                if (Q.in === tK1.HttpApiKeyAuthLocation.QUERY) Z.query[Q.name] = B.apiKey;
                else if (Q.in === tK1.HttpApiKeyAuthLocation.HEADER) Z.headers[Q.name] = Q.scheme ? `${Q.scheme} ${B.apiKey}` : B.apiKey;
                else throw new Error("request can only be signed with `apiKey` locations `query` or `header`, but found: `" + Q.in + "`");
                return Z
            }
        },
        yd9 = class {
            static {
                GZ(this, "HttpBearerAuthSigner")
            }
            async sign(A, B, Q) {
                let Z = rn1.HttpRequest.clone(A);
                if (!B.token) throw new Error("request could not be signed with `token` since the `token` is not defined");
                return Z.headers.Authorization = `Bearer ${B.token}`, Z
            }
        },
        kd9 = class {
            static {
                GZ(this, "NoAuthSigner")
            }
            async sign(A, B, Q) {
                return A
            }
        },
        U2A = GZ((A) => (B) => $2A(B) && B.expiration.getTime() - Date.now() < A, "createIsIdentityExpiredFunction"),
        w2A = 300000,
        _d9 = U2A(w2A),
        $2A = GZ((A) => A.expiration !== void 0, "doesIdentityRequireRefresh"),
        xd9 = GZ((A, B, Q) => {
            if (A === void 0) return;
            let Z = typeof A !== "function" ? async () => Promise.resolve(A): A, D, G, F, I = !1, Y = GZ(async (W) => {
                if (!G) G = Z(W);
                try {
                    D = await G, F = !0, I = !1
                } finally {
                    G = void 0
                }
                return D
            }, "coalesceProvider");
            if (B === void 0) return async (W) => {
                if (!F || W?.forceRefresh) D = await Y(W);
                return D
            };
            return async (W) => {
                if (!F || W?.forceRefresh) D = await Y(W);
                if (I) return D;
                if (!Q(D)) return I = !0, D;
                if (B(D)) return await Y(W), D;
                return D
            }
        }, "memoizeIdentityProvider")
});