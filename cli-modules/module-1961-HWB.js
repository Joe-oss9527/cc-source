var HWB = E((B23, CWB) => {
    var {
        defineProperty: ak1,
        getOwnPropertyDescriptor: Fm6,
        getOwnPropertyNames: Im6
    } = Object, Ym6 = Object.prototype.hasOwnProperty, uE = (A, B) => ak1(A, "name", {
        value: B,
        configurable: !0
    }), Wm6 = (A, B) => {
        for (var Q in B) ak1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Jm6 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Im6(B))
                if (!Ym6.call(A, D) && D !== Q) ak1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Fm6(B, D)) || Z.enumerable
                })
        }
        return A
    }, Xm6 = (A) => Jm6(ak1({}, "__esModule", {
        value: !0
    }), A), KWB = {};
    Wm6(KWB, {
        constructStack: () => pz0
    });
    CWB.exports = Xm6(KWB);
    var bm = uE((A, B) => {
            let Q = [];
            if (A) Q.push(A);
            if (B)
                for (let Z of B) Q.push(Z);
            return Q
        }, "getAllAliases"),
        rx = uE((A, B) => {
            return `${A||"anonymous"}${B&&B.length>0?` (a.k.a. ${B.join(",")})`:""}`
        }, "getMiddlewareNameWithAliases"),
        pz0 = uE(() => {
            let A = [],
                B = [],
                Q = !1,
                Z = new Set,
                D = uE((X) => X.sort((V, K) => XWB[K.step] - XWB[V.step] || VWB[K.priority || "normal"] - VWB[V.priority || "normal"]), "sort"),
                G = uE((X) => {
                    let V = !1,
                        K = uE((C) => {
                            let H = bm(C.name, C.aliases);
                            if (H.includes(X)) {
                                V = !0;
                                for (let z of H) Z.delete(z);
                                return !1
                            }
                            return !0
                        }, "filterCb");
                    return A = A.filter(K), B = B.filter(K), V
                }, "removeByName"),
                F = uE((X) => {
                    let V = !1,
                        K = uE((C) => {
                            if (C.middleware === X) {
                                V = !0;
                                for (let H of bm(C.name, C.aliases)) Z.delete(H);
                                return !1
                            }
                            return !0
                        }, "filterCb");
                    return A = A.filter(K), B = B.filter(K), V
                }, "removeByReference"),
                I = uE((X) => {
                    var V;
                    return A.forEach((K) => {
                        X.add(K.middleware, {
                            ...K
                        })
                    }), B.forEach((K) => {
                        X.addRelativeTo(K.middleware, {
                            ...K
                        })
                    }), (V = X.identifyOnResolve) == null || V.call(X, J.identifyOnResolve()), X
                }, "cloneTo"),
                Y = uE((X) => {
                    let V = [];
                    return X.before.forEach((K) => {
                        if (K.before.length === 0 && K.after.length === 0) V.push(K);
                        else V.push(...Y(K))
                    }), V.push(X), X.after.reverse().forEach((K) => {
                        if (K.before.length === 0 && K.after.length === 0) V.push(K);
                        else V.push(...Y(K))
                    }), V
                }, "expandRelativeMiddlewareList"),
                W = uE((X = !1) => {
                    let V = [],
                        K = [],
                        C = {};
                    return A.forEach((z) => {
                        let $ = {
                            ...z,
                            before: [],
                            after: []
                        };
                        for (let L of bm($.name, $.aliases)) C[L] = $;
                        V.push($)
                    }), B.forEach((z) => {
                        let $ = {
                            ...z,
                            before: [],
                            after: []
                        };
                        for (let L of bm($.name, $.aliases)) C[L] = $;
                        K.push($)
                    }), K.forEach((z) => {
                        if (z.toMiddleware) {
                            let $ = C[z.toMiddleware];
                            if ($ === void 0) {
                                if (X) return;
                                throw new Error(`${z.toMiddleware} is not found when adding ${rx(z.name,z.aliases)} middleware ${z.relation} ${z.toMiddleware}`)
                            }
                            if (z.relation === "after") $.after.push(z);
                            if (z.relation === "before") $.before.push(z)
                        }
                    }), D(V).map(Y).reduce((z, $) => {
                        return z.push(...$), z
                    }, [])
                }, "getMiddlewareList"),
                J = {
                    add: (X, V = {}) => {
                        let {
                            name: K,
                            override: C,
                            aliases: H
                        } = V, z = {
                            step: "initialize",
                            priority: "normal",
                            middleware: X,
                            ...V
                        }, $ = bm(K, H);
                        if ($.length > 0) {
                            if ($.some((L) => Z.has(L))) {
                                if (!C) throw new Error(`Duplicate middleware name '${rx(K,H)}'`);
                                for (let L of $) {
                                    let N = A.findIndex((O) => {
                                        var P;
                                        return O.name === L || ((P = O.aliases) == null ? void 0 : P.some((j) => j === L))
                                    });
                                    if (N === -1) continue;
                                    let R = A[N];
                                    if (R.step !== z.step || z.priority !== R.priority) throw new Error(`"${rx(R.name,R.aliases)}" middleware with ${R.priority} priority in ${R.step} step cannot be overridden by "${rx(K,H)}" middleware with ${z.priority} priority in ${z.step} step.`);
                                    A.splice(N, 1)
                                }
                            }
                            for (let L of $) Z.add(L)
                        }
                        A.push(z)
                    },
                    addRelativeTo: (X, V) => {
                        let {
                            name: K,
                            override: C,
                            aliases: H
                        } = V, z = {
                            middleware: X,
                            ...V
                        }, $ = bm(K, H);
                        if ($.length > 0) {
                            if ($.some((L) => Z.has(L))) {
                                if (!C) throw new Error(`Duplicate middleware name '${rx(K,H)}'`);
                                for (let L of $) {
                                    let N = B.findIndex((O) => {
                                        var P;
                                        return O.name === L || ((P = O.aliases) == null ? void 0 : P.some((j) => j === L))
                                    });
                                    if (N === -1) continue;
                                    let R = B[N];
                                    if (R.toMiddleware !== z.toMiddleware || R.relation !== z.relation) throw new Error(`"${rx(R.name,R.aliases)}" middleware ${R.relation} "${R.toMiddleware}" middleware cannot be overridden by "${rx(K,H)}" middleware ${z.relation} "${z.toMiddleware}" middleware.`);
                                    B.splice(N, 1)
                                }
                            }
                            for (let L of $) Z.add(L)
                        }
                        B.push(z)
                    },
                    clone: () => I(pz0()),
                    use: (X) => {
                        X.applyToStack(J)
                    },
                    remove: (X) => {
                        if (typeof X === "string") return G(X);
                        else return F(X)
                    },
                    removeByTag: (X) => {
                        let V = !1,
                            K = uE((C) => {
                                let {
                                    tags: H,
                                    name: z,
                                    aliases: $
                                } = C;
                                if (H && H.includes(X)) {
                                    let L = bm(z, $);
                                    for (let N of L) Z.delete(N);
                                    return V = !0, !1
                                }
                                return !0
                            }, "filterCb");
                        return A = A.filter(K), B = B.filter(K), V
                    },
                    concat: (X) => {
                        var V;
                        let K = I(pz0());
                        return K.use(X), K.identifyOnResolve(Q || K.identifyOnResolve() || (((V = X.identifyOnResolve) == null ? void 0 : V.call(X)) ?? !1)), K
                    },
                    applyToStack: I,
                    identify: () => {
                        return W(!0).map((X) => {
                            let V = X.step ?? X.relation + " " + X.toMiddleware;
                            return rx(X.name, X.aliases) + " - " + V
                        })
                    },
                    identifyOnResolve(X) {
                        if (typeof X === "boolean") Q = X;
                        return Q
                    },
                    resolve: (X, V) => {
                        for (let K of W().map((C) => C.middleware).reverse()) X = K(X, V);
                        if (Q) console.log(J.identify());
                        return X
                    }
                };
            return J
        }, "constructStack"),
        XWB = {
            initialize: 5,
            serialize: 4,
            build: 3,
            finalizeRequest: 2,
            deserialize: 1
        },
        VWB = {
            high: 3,
            normal: 2,
            low: 1
        }
});