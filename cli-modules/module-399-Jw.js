var Jw = E((fe8, u9A) => {
    var {
        defineProperty: MC1,
        getOwnPropertyDescriptor: Vp9,
        getOwnPropertyNames: Kp9
    } = Object, Cp9 = Object.prototype.hasOwnProperty, eH = (A, B) => MC1(A, "name", {
        value: B,
        configurable: !0
    }), Hp9 = (A, B) => {
        for (var Q in B) MC1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, zp9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Kp9(B))
                if (!Cp9.call(A, D) && D !== Q) MC1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Vp9(B, D)) || Z.enumerable
                })
        }
        return A
    }, Ep9 = (A) => zp9(MC1({}, "__esModule", {
        value: !0
    }), A), g9A = {};
    Hp9(g9A, {
        constructStack: () => $a1
    });
    u9A.exports = Ep9(g9A);
    var $h = eH((A, B) => {
            let Q = [];
            if (A) Q.push(A);
            if (B)
                for (let Z of B) Q.push(Z);
            return Q
        }, "getAllAliases"),
        Ny = eH((A, B) => {
            return `${A||"anonymous"}${B&&B.length>0?` (a.k.a. ${B.join(",")})`:""}`
        }, "getMiddlewareNameWithAliases"),
        $a1 = eH(() => {
            let A = [],
                B = [],
                Q = !1,
                Z = new Set,
                D = eH((X) => X.sort((V, K) => f9A[K.step] - f9A[V.step] || h9A[K.priority || "normal"] - h9A[V.priority || "normal"]), "sort"),
                G = eH((X) => {
                    let V = !1,
                        K = eH((C) => {
                            let H = $h(C.name, C.aliases);
                            if (H.includes(X)) {
                                V = !0;
                                for (let z of H) Z.delete(z);
                                return !1
                            }
                            return !0
                        }, "filterCb");
                    return A = A.filter(K), B = B.filter(K), V
                }, "removeByName"),
                F = eH((X) => {
                    let V = !1,
                        K = eH((C) => {
                            if (C.middleware === X) {
                                V = !0;
                                for (let H of $h(C.name, C.aliases)) Z.delete(H);
                                return !1
                            }
                            return !0
                        }, "filterCb");
                    return A = A.filter(K), B = B.filter(K), V
                }, "removeByReference"),
                I = eH((X) => {
                    return A.forEach((V) => {
                        X.add(V.middleware, {
                            ...V
                        })
                    }), B.forEach((V) => {
                        X.addRelativeTo(V.middleware, {
                            ...V
                        })
                    }), X.identifyOnResolve?.(J.identifyOnResolve()), X
                }, "cloneTo"),
                Y = eH((X) => {
                    let V = [];
                    return X.before.forEach((K) => {
                        if (K.before.length === 0 && K.after.length === 0) V.push(K);
                        else V.push(...Y(K))
                    }), V.push(X), X.after.reverse().forEach((K) => {
                        if (K.before.length === 0 && K.after.length === 0) V.push(K);
                        else V.push(...Y(K))
                    }), V
                }, "expandRelativeMiddlewareList"),
                W = eH((X = !1) => {
                    let V = [],
                        K = [],
                        C = {};
                    return A.forEach((z) => {
                        let $ = {
                            ...z,
                            before: [],
                            after: []
                        };
                        for (let L of $h($.name, $.aliases)) C[L] = $;
                        V.push($)
                    }), B.forEach((z) => {
                        let $ = {
                            ...z,
                            before: [],
                            after: []
                        };
                        for (let L of $h($.name, $.aliases)) C[L] = $;
                        K.push($)
                    }), K.forEach((z) => {
                        if (z.toMiddleware) {
                            let $ = C[z.toMiddleware];
                            if ($ === void 0) {
                                if (X) return;
                                throw new Error(`${z.toMiddleware} is not found when adding ${Ny(z.name,z.aliases)} middleware ${z.relation} ${z.toMiddleware}`)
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
                        }, $ = $h(K, H);
                        if ($.length > 0) {
                            if ($.some((L) => Z.has(L))) {
                                if (!C) throw new Error(`Duplicate middleware name '${Ny(K,H)}'`);
                                for (let L of $) {
                                    let N = A.findIndex((O) => O.name === L || O.aliases?.some((P) => P === L));
                                    if (N === -1) continue;
                                    let R = A[N];
                                    if (R.step !== z.step || z.priority !== R.priority) throw new Error(`"${Ny(R.name,R.aliases)}" middleware with ${R.priority} priority in ${R.step} step cannot be overridden by "${Ny(K,H)}" middleware with ${z.priority} priority in ${z.step} step.`);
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
                        }, $ = $h(K, H);
                        if ($.length > 0) {
                            if ($.some((L) => Z.has(L))) {
                                if (!C) throw new Error(`Duplicate middleware name '${Ny(K,H)}'`);
                                for (let L of $) {
                                    let N = B.findIndex((O) => O.name === L || O.aliases?.some((P) => P === L));
                                    if (N === -1) continue;
                                    let R = B[N];
                                    if (R.toMiddleware !== z.toMiddleware || R.relation !== z.relation) throw new Error(`"${Ny(R.name,R.aliases)}" middleware ${R.relation} "${R.toMiddleware}" middleware cannot be overridden by "${Ny(K,H)}" middleware ${z.relation} "${z.toMiddleware}" middleware.`);
                                    B.splice(N, 1)
                                }
                            }
                            for (let L of $) Z.add(L)
                        }
                        B.push(z)
                    },
                    clone: () => I($a1()),
                    use: (X) => {
                        X.applyToStack(J)
                    },
                    remove: (X) => {
                        if (typeof X === "string") return G(X);
                        else return F(X)
                    },
                    removeByTag: (X) => {
                        let V = !1,
                            K = eH((C) => {
                                let {
                                    tags: H,
                                    name: z,
                                    aliases: $
                                } = C;
                                if (H && H.includes(X)) {
                                    let L = $h(z, $);
                                    for (let N of L) Z.delete(N);
                                    return V = !0, !1
                                }
                                return !0
                            }, "filterCb");
                        return A = A.filter(K), B = B.filter(K), V
                    },
                    concat: (X) => {
                        let V = I($a1());
                        return V.use(X), V.identifyOnResolve(Q || V.identifyOnResolve() || (X.identifyOnResolve?.() ?? !1)), V
                    },
                    applyToStack: I,
                    identify: () => {
                        return W(!0).map((X) => {
                            let V = X.step ?? X.relation + " " + X.toMiddleware;
                            return Ny(X.name, X.aliases) + " - " + V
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
        f9A = {
            initialize: 5,
            serialize: 4,
            build: 3,
            finalizeRequest: 2,
            deserialize: 1
        },
        h9A = {
            high: 3,
            normal: 2,
            low: 1
        }
});