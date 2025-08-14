var eh = E((g45, fSA) => {
    var {
        kConstruct: ryQ
    } = XZ(), {
        kEnumerableProperty: un
    } = e4(), {
        iteratorMixin: oyQ,
        isValidHeaderName: V41,
        isValidHeaderValue: kSA
    } = tK(), {
        webidl: Z8
    } = LY(), SA0 = W1("node:assert"), jU1 = W1("node:util"), iG = Symbol("headers map"), BC = Symbol("headers map sorted");

    function ySA(A) {
        return A === 10 || A === 13 || A === 9 || A === 32
    }

    function _SA(A) {
        let B = 0,
            Q = A.length;
        while (Q > B && ySA(A.charCodeAt(Q - 1))) --Q;
        while (Q > B && ySA(A.charCodeAt(B))) ++B;
        return B === 0 && Q === A.length ? A : A.substring(B, Q)
    }

    function xSA(A, B) {
        if (Array.isArray(B))
            for (let Q = 0; Q < B.length; ++Q) {
                let Z = B[Q];
                if (Z.length !== 2) throw Z8.errors.exception({
                    header: "Headers constructor",
                    message: `expected name/value pair to be length 2, found ${Z.length}.`
                });
                jA0(A, Z[0], Z[1])
            } else if (typeof B === "object" && B !== null) {
                let Q = Object.keys(B);
                for (let Z = 0; Z < Q.length; ++Z) jA0(A, Q[Z], B[Q[Z]])
            } else throw Z8.errors.conversionFailed({
                prefix: "Headers constructor",
                argument: "Argument 1",
                types: ["sequence<sequence<ByteString>>", "record<ByteString, ByteString>"]
            })
    }

    function jA0(A, B, Q) {
        if (Q = _SA(Q), !V41(B)) throw Z8.errors.invalidArgument({
            prefix: "Headers.append",
            value: B,
            type: "header name"
        });
        else if (!kSA(Q)) throw Z8.errors.invalidArgument({
            prefix: "Headers.append",
            value: Q,
            type: "header value"
        });
        if (bSA(A) === "immutable") throw new TypeError("immutable");
        return yA0(A).append(B, Q, !1)
    }

    function vSA(A, B) {
        return A[0] < B[0] ? -1 : 1
    }
    class yU1 {
        cookies = null;
        constructor(A) {
            if (A instanceof yU1) this[iG] = new Map(A[iG]), this[BC] = A[BC], this.cookies = A.cookies === null ? null : [...A.cookies];
            else this[iG] = new Map(A), this[BC] = null
        }
        contains(A, B) {
            return this[iG].has(B ? A : A.toLowerCase())
        }
        clear() {
            this[iG].clear(), this[BC] = null, this.cookies = null
        }
        append(A, B, Q) {
            this[BC] = null;
            let Z = Q ? A : A.toLowerCase(),
                D = this[iG].get(Z);
            if (D) {
                let G = Z === "cookie" ? "; " : ", ";
                this[iG].set(Z, {
                    name: D.name,
                    value: `${D.value}${G}${B}`
                })
            } else this[iG].set(Z, {
                name: A,
                value: B
            });
            if (Z === "set-cookie")(this.cookies ??= []).push(B)
        }
        set(A, B, Q) {
            this[BC] = null;
            let Z = Q ? A : A.toLowerCase();
            if (Z === "set-cookie") this.cookies = [B];
            this[iG].set(Z, {
                name: A,
                value: B
            })
        }
        delete(A, B) {
            if (this[BC] = null, !B) A = A.toLowerCase();
            if (A === "set-cookie") this.cookies = null;
            this[iG].delete(A)
        }
        get(A, B) {
            return this[iG].get(B ? A : A.toLowerCase())?.value ?? null
        }*[Symbol.iterator]() {
            for (let {
                    0: A,
                    1: {
                        value: B
                    }
                }
                of this[iG]) yield [A, B]
        }
        get entries() {
            let A = {};
            if (this[iG].size !== 0)
                for (let {
                        name: B,
                        value: Q
                    }
                    of this[iG].values()) A[B] = Q;
            return A
        }
        rawValues() {
            return this[iG].values()
        }
        get entriesList() {
            let A = [];
            if (this[iG].size !== 0)
                for (let {
                        0: B,
                        1: {
                            name: Q,
                            value: Z
                        }
                    }
                    of this[iG])
                    if (B === "set-cookie")
                        for (let D of this.cookies) A.push([Q, D]);
                    else A.push([Q, Z]);
            return A
        }
        toSortedArray() {
            let A = this[iG].size,
                B = new Array(A);
            if (A <= 32) {
                if (A === 0) return B;
                let Q = this[iG][Symbol.iterator](),
                    Z = Q.next().value;
                B[0] = [Z[0], Z[1].value], SA0(Z[1].value !== null);
                for (let D = 1, G = 0, F = 0, I = 0, Y = 0, W, J; D < A; ++D) {
                    J = Q.next().value, W = B[D] = [J[0], J[1].value], SA0(W[1] !== null), I = 0, F = D;
                    while (I < F)
                        if (Y = I + (F - I >> 1), B[Y][0] <= W[0]) I = Y + 1;
                        else F = Y;
                    if (D !== Y) {
                        G = D;
                        while (G > I) B[G] = B[--G];
                        B[I] = W
                    }
                }
                if (!Q.next().done) throw new TypeError("Unreachable");
                return B
            } else {
                let Q = 0;
                for (let {
                        0: Z,
                        1: {
                            value: D
                        }
                    }
                    of this[iG]) B[Q++] = [Z, D], SA0(D !== null);
                return B.sort(vSA)
            }
        }
    }
    class pW {
        #A;
        #B;
        constructor(A = void 0) {
            if (Z8.util.markAsUncloneable(this), A === ryQ) return;
            if (this.#B = new yU1, this.#A = "none", A !== void 0) A = Z8.converters.HeadersInit(A, "Headers contructor", "init"), xSA(this, A)
        }
        append(A, B) {
            Z8.brandCheck(this, pW), Z8.argumentLengthCheck(arguments, 2, "Headers.append");
            let Q = "Headers.append";
            return A = Z8.converters.ByteString(A, Q, "name"), B = Z8.converters.ByteString(B, Q, "value"), jA0(this, A, B)
        }
        delete(A) {
            Z8.brandCheck(this, pW), Z8.argumentLengthCheck(arguments, 1, "Headers.delete");
            let B = "Headers.delete";
            if (A = Z8.converters.ByteString(A, B, "name"), !V41(A)) throw Z8.errors.invalidArgument({
                prefix: "Headers.delete",
                value: A,
                type: "header name"
            });
            if (this.#A === "immutable") throw new TypeError("immutable");
            if (!this.#B.contains(A, !1)) return;
            this.#B.delete(A, !1)
        }
        get(A) {
            Z8.brandCheck(this, pW), Z8.argumentLengthCheck(arguments, 1, "Headers.get");
            let B = "Headers.get";
            if (A = Z8.converters.ByteString(A, B, "name"), !V41(A)) throw Z8.errors.invalidArgument({
                prefix: B,
                value: A,
                type: "header name"
            });
            return this.#B.get(A, !1)
        }
        has(A) {
            Z8.brandCheck(this, pW), Z8.argumentLengthCheck(arguments, 1, "Headers.has");
            let B = "Headers.has";
            if (A = Z8.converters.ByteString(A, B, "name"), !V41(A)) throw Z8.errors.invalidArgument({
                prefix: B,
                value: A,
                type: "header name"
            });
            return this.#B.contains(A, !1)
        }
        set(A, B) {
            Z8.brandCheck(this, pW), Z8.argumentLengthCheck(arguments, 2, "Headers.set");
            let Q = "Headers.set";
            if (A = Z8.converters.ByteString(A, Q, "name"), B = Z8.converters.ByteString(B, Q, "value"), B = _SA(B), !V41(A)) throw Z8.errors.invalidArgument({
                prefix: Q,
                value: A,
                type: "header name"
            });
            else if (!kSA(B)) throw Z8.errors.invalidArgument({
                prefix: Q,
                value: B,
                type: "header value"
            });
            if (this.#A === "immutable") throw new TypeError("immutable");
            this.#B.set(A, B, !1)
        }
        getSetCookie() {
            Z8.brandCheck(this, pW);
            let A = this.#B.cookies;
            if (A) return [...A];
            return []
        }
        get[BC]() {
            if (this.#B[BC]) return this.#B[BC];
            let A = [],
                B = this.#B.toSortedArray(),
                Q = this.#B.cookies;
            if (Q === null || Q.length === 1) return this.#B[BC] = B;
            for (let Z = 0; Z < B.length; ++Z) {
                let {
                    0: D,
                    1: G
                } = B[Z];
                if (D === "set-cookie")
                    for (let F = 0; F < Q.length; ++F) A.push([D, Q[F]]);
                else A.push([D, G])
            }
            return this.#B[BC] = A
        } [jU1.inspect.custom](A, B) {
            return B.depth ??= A, `Headers ${jU1.formatWithOptions(B,this.#B.entries)}`
        }
        static getHeadersGuard(A) {
            return A.#A
        }
        static setHeadersGuard(A, B) {
            A.#A = B
        }
        static getHeadersList(A) {
            return A.#B
        }
        static setHeadersList(A, B) {
            A.#B = B
        }
    }
    var {
        getHeadersGuard: bSA,
        setHeadersGuard: tyQ,
        getHeadersList: yA0,
        setHeadersList: eyQ
    } = pW;
    Reflect.deleteProperty(pW, "getHeadersGuard");
    Reflect.deleteProperty(pW, "setHeadersGuard");
    Reflect.deleteProperty(pW, "getHeadersList");
    Reflect.deleteProperty(pW, "setHeadersList");
    oyQ("Headers", pW, BC, 0, 1);
    Object.defineProperties(pW.prototype, {
        append: un,
        delete: un,
        get: un,
        has: un,
        set: un,
        getSetCookie: un,
        [Symbol.toStringTag]: {
            value: "Headers",
            configurable: !0
        },
        [jU1.inspect.custom]: {
            enumerable: !1
        }
    });
    Z8.converters.HeadersInit = function(A, B, Q) {
        if (Z8.util.Type(A) === "Object") {
            let Z = Reflect.get(A, Symbol.iterator);
            if (!jU1.types.isProxy(A) && Z === pW.prototype.entries) try {
                return yA0(A).entriesList
            } catch {}
            if (typeof Z === "function") return Z8.converters["sequence<sequence<ByteString>>"](A, B, Q, Z.bind(A));
            return Z8.converters["record<ByteString, ByteString>"](A, B, Q)
        }
        throw Z8.errors.conversionFailed({
            prefix: "Headers constructor",
            argument: "Argument 1",
            types: ["sequence<sequence<ByteString>>", "record<ByteString, ByteString>"]
        })
    };
    fSA.exports = {
        fill: xSA,
        compareHeaderName: vSA,
        Headers: pW,
        HeadersList: yU1,
        getHeadersGuard: bSA,
        setHeadersGuard: tyQ,
        setHeadersList: eyQ,
        getHeadersList: yA0
    }
});