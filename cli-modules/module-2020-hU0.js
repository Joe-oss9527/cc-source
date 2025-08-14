var hU0 = E((m18) => {
    var eV = Jx1(),
        h3 = Vx1(),
        g18 = _EB(),
        vEB = h3.newObjectInRealm,
        wG = h3.implSymbol,
        bEB = h3.ctorRegistrySymbol;
    m18.is = (A) => {
        return h3.isObject(A) && h3.hasOwn(A, wG) && A[wG] instanceof Zv.implementation
    };
    m18.isImpl = (A) => {
        return h3.isObject(A) && A instanceof Zv.implementation
    };
    m18.convert = (A, B, {
        context: Q = "The provided value"
    } = {}) => {
        if (m18.is(B)) return h3.implForWrapper(B);
        throw new A.TypeError(`${Q} is not of type 'URLSearchParams'.`)
    };
    m18.createDefaultIterator = (A, B, Q) => {
        let D = A[bEB]["URLSearchParams Iterator"],
            G = Object.create(D);
        return Object.defineProperty(G, h3.iterInternalSymbol, {
            value: {
                target: B,
                kind: Q,
                index: 0
            },
            configurable: !0
        }), G
    };

    function fEB(A, B) {
        let Q;
        if (B !== void 0) Q = B.prototype;
        if (!h3.isObject(Q)) Q = A[bEB].URLSearchParams.prototype;
        return Object.create(Q)
    }
    m18.create = (A, B, Q) => {
        let Z = fEB(A);
        return m18.setup(Z, A, B, Q)
    };
    m18.createImpl = (A, B, Q) => {
        let Z = m18.create(A, B, Q);
        return h3.implForWrapper(Z)
    };
    m18._internalSetup = (A, B) => {};
    m18.setup = (A, B, Q = [], Z = {}) => {
        if (Z.wrapper = A, m18._internalSetup(A, B), Object.defineProperty(A, wG, {
                value: new Zv.implementation(B, Q, Z),
                configurable: !0
            }), A[wG][h3.wrapperSymbol] = A, Zv.init) Zv.init(A[wG]);
        return A
    };
    m18.new = (A, B) => {
        let Q = fEB(A, B);
        if (m18._internalSetup(Q, A), Object.defineProperty(Q, wG, {
                value: Object.create(Zv.implementation.prototype),
                configurable: !0
            }), Q[wG][h3.wrapperSymbol] = Q, Zv.init) Zv.init(Q[wG]);
        return Q[wG]
    };
    var u18 = new Set(["Window", "Worker"]);
    m18.install = (A, B) => {
        if (!B.some((D) => u18.has(D))) return;
        let Q = h3.initCtorRegistry(A);
        class Z {
            constructor() {
                let D = [];
                {
                    let G = arguments[0];
                    if (G !== void 0)
                        if (h3.isObject(G))
                            if (G[Symbol.iterator] !== void 0)
                                if (!h3.isObject(G)) throw new A.TypeError("Failed to construct 'URLSearchParams': parameter 1 sequence is not an iterable object.");
                                else {
                                    let F = [],
                                        I = G;
                                    for (let Y of I) {
                                        if (!h3.isObject(Y)) throw new A.TypeError("Failed to construct 'URLSearchParams': parameter 1 sequence's element is not an iterable object.");
                                        else {
                                            let W = [],
                                                J = Y;
                                            for (let X of J) X = eV.USVString(X, {
                                                context: "Failed to construct 'URLSearchParams': parameter 1 sequence's element's element",
                                                globals: A
                                            }), W.push(X);
                                            Y = W
                                        }
                                        F.push(Y)
                                    }
                                    G = F
                                }
                    else if (!h3.isObject(G)) throw new A.TypeError("Failed to construct 'URLSearchParams': parameter 1 record is not an object.");
                    else {
                        let F = Object.create(null);
                        for (let I of Reflect.ownKeys(G)) {
                            let Y = Object.getOwnPropertyDescriptor(G, I);
                            if (Y && Y.enumerable) {
                                let W = I;
                                W = eV.USVString(W, {
                                    context: "Failed to construct 'URLSearchParams': parameter 1 record's key",
                                    globals: A
                                });
                                let J = G[I];
                                J = eV.USVString(J, {
                                    context: "Failed to construct 'URLSearchParams': parameter 1 record's value",
                                    globals: A
                                }), F[W] = J
                            }
                        }
                        G = F
                    } else G = eV.USVString(G, {
                        context: "Failed to construct 'URLSearchParams': parameter 1",
                        globals: A
                    });
                    else G = "";
                    D.push(G)
                }
                return m18.setup(Object.create(new.target.prototype), A, D)
            }
            append(D, G) {
                let F = this !== null && this !== void 0 ? this : A;
                if (!m18.is(F)) throw new A.TypeError("'append' called on an object that is not a valid instance of URLSearchParams.");
                if (arguments.length < 2) throw new A.TypeError(`Failed to execute 'append' on 'URLSearchParams': 2 arguments required, but only ${arguments.length} present.`);
                let I = [];
                {
                    let Y = arguments[0];
                    Y = eV.USVString(Y, {
                        context: "Failed to execute 'append' on 'URLSearchParams': parameter 1",
                        globals: A
                    }), I.push(Y)
                } {
                    let Y = arguments[1];
                    Y = eV.USVString(Y, {
                        context: "Failed to execute 'append' on 'URLSearchParams': parameter 2",
                        globals: A
                    }), I.push(Y)
                }
                return h3.tryWrapperForImpl(F[wG].append(...I))
            }
            delete(D) {
                let G = this !== null && this !== void 0 ? this : A;
                if (!m18.is(G)) throw new A.TypeError("'delete' called on an object that is not a valid instance of URLSearchParams.");
                if (arguments.length < 1) throw new A.TypeError(`Failed to execute 'delete' on 'URLSearchParams': 1 argument required, but only ${arguments.length} present.`);
                let F = [];
                {
                    let I = arguments[0];
                    I = eV.USVString(I, {
                        context: "Failed to execute 'delete' on 'URLSearchParams': parameter 1",
                        globals: A
                    }), F.push(I)
                } {
                    let I = arguments[1];
                    if (I !== void 0) I = eV.USVString(I, {
                        context: "Failed to execute 'delete' on 'URLSearchParams': parameter 2",
                        globals: A
                    });
                    F.push(I)
                }
                return h3.tryWrapperForImpl(G[wG].delete(...F))
            }
            get(D) {
                let G = this !== null && this !== void 0 ? this : A;
                if (!m18.is(G)) throw new A.TypeError("'get' called on an object that is not a valid instance of URLSearchParams.");
                if (arguments.length < 1) throw new A.TypeError(`Failed to execute 'get' on 'URLSearchParams': 1 argument required, but only ${arguments.length} present.`);
                let F = [];
                {
                    let I = arguments[0];
                    I = eV.USVString(I, {
                        context: "Failed to execute 'get' on 'URLSearchParams': parameter 1",
                        globals: A
                    }), F.push(I)
                }
                return G[wG].get(...F)
            }
            getAll(D) {
                let G = this !== null && this !== void 0 ? this : A;
                if (!m18.is(G)) throw new A.TypeError("'getAll' called on an object that is not a valid instance of URLSearchParams.");
                if (arguments.length < 1) throw new A.TypeError(`Failed to execute 'getAll' on 'URLSearchParams': 1 argument required, but only ${arguments.length} present.`);
                let F = [];
                {
                    let I = arguments[0];
                    I = eV.USVString(I, {
                        context: "Failed to execute 'getAll' on 'URLSearchParams': parameter 1",
                        globals: A
                    }), F.push(I)
                }
                return h3.tryWrapperForImpl(G[wG].getAll(...F))
            }
            has(D) {
                let G = this !== null && this !== void 0 ? this : A;
                if (!m18.is(G)) throw new A.TypeError("'has' called on an object that is not a valid instance of URLSearchParams.");
                if (arguments.length < 1) throw new A.TypeError(`Failed to execute 'has' on 'URLSearchParams': 1 argument required, but only ${arguments.length} present.`);
                let F = [];
                {
                    let I = arguments[0];
                    I = eV.USVString(I, {
                        context: "Failed to execute 'has' on 'URLSearchParams': parameter 1",
                        globals: A
                    }), F.push(I)
                } {
                    let I = arguments[1];
                    if (I !== void 0) I = eV.USVString(I, {
                        context: "Failed to execute 'has' on 'URLSearchParams': parameter 2",
                        globals: A
                    });
                    F.push(I)
                }
                return G[wG].has(...F)
            }
            set(D, G) {
                let F = this !== null && this !== void 0 ? this : A;
                if (!m18.is(F)) throw new A.TypeError("'set' called on an object that is not a valid instance of URLSearchParams.");
                if (arguments.length < 2) throw new A.TypeError(`Failed to execute 'set' on 'URLSearchParams': 2 arguments required, but only ${arguments.length} present.`);
                let I = [];
                {
                    let Y = arguments[0];
                    Y = eV.USVString(Y, {
                        context: "Failed to execute 'set' on 'URLSearchParams': parameter 1",
                        globals: A
                    }), I.push(Y)
                } {
                    let Y = arguments[1];
                    Y = eV.USVString(Y, {
                        context: "Failed to execute 'set' on 'URLSearchParams': parameter 2",
                        globals: A
                    }), I.push(Y)
                }
                return h3.tryWrapperForImpl(F[wG].set(...I))
            }
            sort() {
                let D = this !== null && this !== void 0 ? this : A;
                if (!m18.is(D)) throw new A.TypeError("'sort' called on an object that is not a valid instance of URLSearchParams.");
                return h3.tryWrapperForImpl(D[wG].sort())
            }
            toString() {
                let D = this !== null && this !== void 0 ? this : A;
                if (!m18.is(D)) throw new A.TypeError("'toString' called on an object that is not a valid instance of URLSearchParams.");
                return D[wG].toString()
            }
            keys() {
                if (!m18.is(this)) throw new A.TypeError("'keys' called on an object that is not a valid instance of URLSearchParams.");
                return m18.createDefaultIterator(A, this, "key")
            }
            values() {
                if (!m18.is(this)) throw new A.TypeError("'values' called on an object that is not a valid instance of URLSearchParams.");
                return m18.createDefaultIterator(A, this, "value")
            }
            entries() {
                if (!m18.is(this)) throw new A.TypeError("'entries' called on an object that is not a valid instance of URLSearchParams.");
                return m18.createDefaultIterator(A, this, "key+value")
            }
            forEach(D) {
                if (!m18.is(this)) throw new A.TypeError("'forEach' called on an object that is not a valid instance of URLSearchParams.");
                if (arguments.length < 1) throw new A.TypeError("Failed to execute 'forEach' on 'iterable': 1 argument required, but only 0 present.");
                D = g18.convert(A, D, {
                    context: "Failed to execute 'forEach' on 'iterable': The callback provided as parameter 1"
                });
                let G = arguments[1],
                    F = Array.from(this[wG]),
                    I = 0;
                while (I < F.length) {
                    let [Y, W] = F[I].map(h3.tryWrapperForImpl);
                    D.call(G, W, Y, this), F = Array.from(this[wG]), I++
                }
            }
            get size() {
                let D = this !== null && this !== void 0 ? this : A;
                if (!m18.is(D)) throw new A.TypeError("'get size' called on an object that is not a valid instance of URLSearchParams.");
                return D[wG].size
            }
        }
        Object.defineProperties(Z.prototype, {
            append: {
                enumerable: !0
            },
            delete: {
                enumerable: !0
            },
            get: {
                enumerable: !0
            },
            getAll: {
                enumerable: !0
            },
            has: {
                enumerable: !0
            },
            set: {
                enumerable: !0
            },
            sort: {
                enumerable: !0
            },
            toString: {
                enumerable: !0
            },
            keys: {
                enumerable: !0
            },
            values: {
                enumerable: !0
            },
            entries: {
                enumerable: !0
            },
            forEach: {
                enumerable: !0
            },
            size: {
                enumerable: !0
            },
            [Symbol.toStringTag]: {
                value: "URLSearchParams",
                configurable: !0
            },
            [Symbol.iterator]: {
                value: Z.prototype.entries,
                configurable: !0,
                writable: !0
            }
        }), Q.URLSearchParams = Z, Q["URLSearchParams Iterator"] = Object.create(Q["%IteratorPrototype%"], {
            [Symbol.toStringTag]: {
                configurable: !0,
                value: "URLSearchParams Iterator"
            }
        }), h3.define(Q["URLSearchParams Iterator"], {
            next() {
                let D = this && this[h3.iterInternalSymbol];
                if (!D) throw new A.TypeError("next() called on a value that is not a URLSearchParams iterator object");
                let {
                    target: G,
                    kind: F,
                    index: I
                } = D, Y = Array.from(G[wG]), W = Y.length;
                if (I >= W) return vEB(A, {
                    value: void 0,
                    done: !0
                });
                let J = Y[I];
                return D.index = I + 1, vEB(A, h3.iteratorResult(J.map(h3.tryWrapperForImpl), F))
            }
        }), Object.defineProperty(A, "URLSearchParams", {
            configurable: !0,
            writable: !0,
            value: Z
        })
    };
    var Zv = xEB()
});