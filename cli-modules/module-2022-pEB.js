var pEB = E((t18) => {
    var VJ = Jx1(),
        AK = Vx1(),
        P8 = AK.implSymbol,
        r18 = AK.ctorRegistrySymbol;
    t18.is = (A) => {
        return AK.isObject(A) && AK.hasOwn(A, P8) && A[P8] instanceof uM.implementation
    };
    t18.isImpl = (A) => {
        return AK.isObject(A) && A instanceof uM.implementation
    };
    t18.convert = (A, B, {
        context: Q = "The provided value"
    } = {}) => {
        if (t18.is(B)) return AK.implForWrapper(B);
        throw new A.TypeError(`${Q} is not of type 'URL'.`)
    };

    function dEB(A, B) {
        let Q;
        if (B !== void 0) Q = B.prototype;
        if (!AK.isObject(Q)) Q = A[r18].URL.prototype;
        return Object.create(Q)
    }
    t18.create = (A, B, Q) => {
        let Z = dEB(A);
        return t18.setup(Z, A, B, Q)
    };
    t18.createImpl = (A, B, Q) => {
        let Z = t18.create(A, B, Q);
        return AK.implForWrapper(Z)
    };
    t18._internalSetup = (A, B) => {};
    t18.setup = (A, B, Q = [], Z = {}) => {
        if (Z.wrapper = A, t18._internalSetup(A, B), Object.defineProperty(A, P8, {
                value: new uM.implementation(B, Q, Z),
                configurable: !0
            }), A[P8][AK.wrapperSymbol] = A, uM.init) uM.init(A[P8]);
        return A
    };
    t18.new = (A, B) => {
        let Q = dEB(A, B);
        if (t18._internalSetup(Q, A), Object.defineProperty(Q, P8, {
                value: Object.create(uM.implementation.prototype),
                configurable: !0
            }), Q[P8][AK.wrapperSymbol] = Q, uM.init) uM.init(Q[P8]);
        return Q[P8]
    };
    var o18 = new Set(["Window", "Worker"]);
    t18.install = (A, B) => {
        if (!B.some((D) => o18.has(D))) return;
        let Q = AK.initCtorRegistry(A);
        class Z {
            constructor(D) {
                if (arguments.length < 1) throw new A.TypeError(`Failed to construct 'URL': 1 argument required, but only ${arguments.length} present.`);
                let G = [];
                {
                    let F = arguments[0];
                    F = VJ.USVString(F, {
                        context: "Failed to construct 'URL': parameter 1",
                        globals: A
                    }), G.push(F)
                } {
                    let F = arguments[1];
                    if (F !== void 0) F = VJ.USVString(F, {
                        context: "Failed to construct 'URL': parameter 2",
                        globals: A
                    });
                    G.push(F)
                }
                return t18.setup(Object.create(new.target.prototype), A, G)
            }
            toJSON() {
                let D = this !== null && this !== void 0 ? this : A;
                if (!t18.is(D)) throw new A.TypeError("'toJSON' called on an object that is not a valid instance of URL.");
                return D[P8].toJSON()
            }
            get href() {
                let D = this !== null && this !== void 0 ? this : A;
                if (!t18.is(D)) throw new A.TypeError("'get href' called on an object that is not a valid instance of URL.");
                return D[P8].href
            }
            set href(D) {
                let G = this !== null && this !== void 0 ? this : A;
                if (!t18.is(G)) throw new A.TypeError("'set href' called on an object that is not a valid instance of URL.");
                D = VJ.USVString(D, {
                    context: "Failed to set the 'href' property on 'URL': The provided value",
                    globals: A
                }), G[P8].href = D
            }
            toString() {
                let D = this;
                if (!t18.is(D)) throw new A.TypeError("'toString' called on an object that is not a valid instance of URL.");
                return D[P8].href
            }
            get origin() {
                let D = this !== null && this !== void 0 ? this : A;
                if (!t18.is(D)) throw new A.TypeError("'get origin' called on an object that is not a valid instance of URL.");
                return D[P8].origin
            }
            get protocol() {
                let D = this !== null && this !== void 0 ? this : A;
                if (!t18.is(D)) throw new A.TypeError("'get protocol' called on an object that is not a valid instance of URL.");
                return D[P8].protocol
            }
            set protocol(D) {
                let G = this !== null && this !== void 0 ? this : A;
                if (!t18.is(G)) throw new A.TypeError("'set protocol' called on an object that is not a valid instance of URL.");
                D = VJ.USVString(D, {
                    context: "Failed to set the 'protocol' property on 'URL': The provided value",
                    globals: A
                }), G[P8].protocol = D
            }
            get username() {
                let D = this !== null && this !== void 0 ? this : A;
                if (!t18.is(D)) throw new A.TypeError("'get username' called on an object that is not a valid instance of URL.");
                return D[P8].username
            }
            set username(D) {
                let G = this !== null && this !== void 0 ? this : A;
                if (!t18.is(G)) throw new A.TypeError("'set username' called on an object that is not a valid instance of URL.");
                D = VJ.USVString(D, {
                    context: "Failed to set the 'username' property on 'URL': The provided value",
                    globals: A
                }), G[P8].username = D
            }
            get password() {
                let D = this !== null && this !== void 0 ? this : A;
                if (!t18.is(D)) throw new A.TypeError("'get password' called on an object that is not a valid instance of URL.");
                return D[P8].password
            }
            set password(D) {
                let G = this !== null && this !== void 0 ? this : A;
                if (!t18.is(G)) throw new A.TypeError("'set password' called on an object that is not a valid instance of URL.");
                D = VJ.USVString(D, {
                    context: "Failed to set the 'password' property on 'URL': The provided value",
                    globals: A
                }), G[P8].password = D
            }
            get host() {
                let D = this !== null && this !== void 0 ? this : A;
                if (!t18.is(D)) throw new A.TypeError("'get host' called on an object that is not a valid instance of URL.");
                return D[P8].host
            }
            set host(D) {
                let G = this !== null && this !== void 0 ? this : A;
                if (!t18.is(G)) throw new A.TypeError("'set host' called on an object that is not a valid instance of URL.");
                D = VJ.USVString(D, {
                    context: "Failed to set the 'host' property on 'URL': The provided value",
                    globals: A
                }), G[P8].host = D
            }
            get hostname() {
                let D = this !== null && this !== void 0 ? this : A;
                if (!t18.is(D)) throw new A.TypeError("'get hostname' called on an object that is not a valid instance of URL.");
                return D[P8].hostname
            }
            set hostname(D) {
                let G = this !== null && this !== void 0 ? this : A;
                if (!t18.is(G)) throw new A.TypeError("'set hostname' called on an object that is not a valid instance of URL.");
                D = VJ.USVString(D, {
                    context: "Failed to set the 'hostname' property on 'URL': The provided value",
                    globals: A
                }), G[P8].hostname = D
            }
            get port() {
                let D = this !== null && this !== void 0 ? this : A;
                if (!t18.is(D)) throw new A.TypeError("'get port' called on an object that is not a valid instance of URL.");
                return D[P8].port
            }
            set port(D) {
                let G = this !== null && this !== void 0 ? this : A;
                if (!t18.is(G)) throw new A.TypeError("'set port' called on an object that is not a valid instance of URL.");
                D = VJ.USVString(D, {
                    context: "Failed to set the 'port' property on 'URL': The provided value",
                    globals: A
                }), G[P8].port = D
            }
            get pathname() {
                let D = this !== null && this !== void 0 ? this : A;
                if (!t18.is(D)) throw new A.TypeError("'get pathname' called on an object that is not a valid instance of URL.");
                return D[P8].pathname
            }
            set pathname(D) {
                let G = this !== null && this !== void 0 ? this : A;
                if (!t18.is(G)) throw new A.TypeError("'set pathname' called on an object that is not a valid instance of URL.");
                D = VJ.USVString(D, {
                    context: "Failed to set the 'pathname' property on 'URL': The provided value",
                    globals: A
                }), G[P8].pathname = D
            }
            get search() {
                let D = this !== null && this !== void 0 ? this : A;
                if (!t18.is(D)) throw new A.TypeError("'get search' called on an object that is not a valid instance of URL.");
                return D[P8].search
            }
            set search(D) {
                let G = this !== null && this !== void 0 ? this : A;
                if (!t18.is(G)) throw new A.TypeError("'set search' called on an object that is not a valid instance of URL.");
                D = VJ.USVString(D, {
                    context: "Failed to set the 'search' property on 'URL': The provided value",
                    globals: A
                }), G[P8].search = D
            }
            get searchParams() {
                let D = this !== null && this !== void 0 ? this : A;
                if (!t18.is(D)) throw new A.TypeError("'get searchParams' called on an object that is not a valid instance of URL.");
                return AK.getSameObject(this, "searchParams", () => {
                    return AK.tryWrapperForImpl(D[P8].searchParams)
                })
            }
            get hash() {
                let D = this !== null && this !== void 0 ? this : A;
                if (!t18.is(D)) throw new A.TypeError("'get hash' called on an object that is not a valid instance of URL.");
                return D[P8].hash
            }
            set hash(D) {
                let G = this !== null && this !== void 0 ? this : A;
                if (!t18.is(G)) throw new A.TypeError("'set hash' called on an object that is not a valid instance of URL.");
                D = VJ.USVString(D, {
                    context: "Failed to set the 'hash' property on 'URL': The provided value",
                    globals: A
                }), G[P8].hash = D
            }
            static parse(D) {
                if (arguments.length < 1) throw new A.TypeError(`Failed to execute 'parse' on 'URL': 1 argument required, but only ${arguments.length} present.`);
                let G = [];
                {
                    let F = arguments[0];
                    F = VJ.USVString(F, {
                        context: "Failed to execute 'parse' on 'URL': parameter 1",
                        globals: A
                    }), G.push(F)
                } {
                    let F = arguments[1];
                    if (F !== void 0) F = VJ.USVString(F, {
                        context: "Failed to execute 'parse' on 'URL': parameter 2",
                        globals: A
                    });
                    G.push(F)
                }
                return AK.tryWrapperForImpl(uM.implementation.parse(A, ...G))
            }
            static canParse(D) {
                if (arguments.length < 1) throw new A.TypeError(`Failed to execute 'canParse' on 'URL': 1 argument required, but only ${arguments.length} present.`);
                let G = [];
                {
                    let F = arguments[0];
                    F = VJ.USVString(F, {
                        context: "Failed to execute 'canParse' on 'URL': parameter 1",
                        globals: A
                    }), G.push(F)
                } {
                    let F = arguments[1];
                    if (F !== void 0) F = VJ.USVString(F, {
                        context: "Failed to execute 'canParse' on 'URL': parameter 2",
                        globals: A
                    });
                    G.push(F)
                }
                return uM.implementation.canParse(...G)
            }
        }
        if (Object.defineProperties(Z.prototype, {
                toJSON: {
                    enumerable: !0
                },
                href: {
                    enumerable: !0
                },
                toString: {
                    enumerable: !0
                },
                origin: {
                    enumerable: !0
                },
                protocol: {
                    enumerable: !0
                },
                username: {
                    enumerable: !0
                },
                password: {
                    enumerable: !0
                },
                host: {
                    enumerable: !0
                },
                hostname: {
                    enumerable: !0
                },
                port: {
                    enumerable: !0
                },
                pathname: {
                    enumerable: !0
                },
                search: {
                    enumerable: !0
                },
                searchParams: {
                    enumerable: !0
                },
                hash: {
                    enumerable: !0
                },
                [Symbol.toStringTag]: {
                    value: "URL",
                    configurable: !0
                }
            }), Object.defineProperties(Z, {
                parse: {
                    enumerable: !0
                },
                canParse: {
                    enumerable: !0
                }
            }), Q.URL = Z, Object.defineProperty(A, "URL", {
                configurable: !0,
                writable: !0,
                value: Z
            }), B.includes("Window")) Object.defineProperty(A, "webkitURL", {
            configurable: !0,
            writable: !0,
            value: Z
        })
    };
    var uM = mEB()
});