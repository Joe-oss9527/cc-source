var e6A = E((l15, t6A) => {
    var {
        defineProperty: tC1,
        getOwnPropertyDescriptor: So9,
        getOwnPropertyNames: jo9
    } = Object, yo9 = Object.prototype.hasOwnProperty, Ty = (A, B) => tC1(A, "name", {
        value: B,
        configurable: !0
    }), ko9 = (A, B) => {
        for (var Q in B) tC1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, _o9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of jo9(B))
                if (!yo9.call(A, D) && D !== Q) tC1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = So9(B, D)) || Z.enumerable
                })
        }
        return A
    }, xo9 = (A) => _o9(tC1({}, "__esModule", {
        value: !0
    }), A), a6A = {};
    ko9(a6A, {
        Field: () => fo9,
        Fields: () => ho9,
        HttpRequest: () => go9,
        HttpResponse: () => uo9,
        IHttpRequest: () => s6A.HttpRequest,
        getHttpHandlerExtensionConfiguration: () => vo9,
        isValidHostname: () => o6A,
        resolveHttpHandlerRuntimeConfig: () => bo9
    });
    t6A.exports = xo9(a6A);
    var vo9 = Ty((A) => {
            return {
                setHttpHandler(B) {
                    A.httpHandler = B
                },
                httpHandler() {
                    return A.httpHandler
                },
                updateHttpClientConfig(B, Q) {
                    A.httpHandler?.updateHttpClientConfig(B, Q)
                },
                httpHandlerConfigs() {
                    return A.httpHandler.httpHandlerConfigs()
                }
            }
        }, "getHttpHandlerExtensionConfiguration"),
        bo9 = Ty((A) => {
            return {
                httpHandler: A.httpHandler()
            }
        }, "resolveHttpHandlerRuntimeConfig"),
        s6A = Bs1(),
        fo9 = class {
            static {
                Ty(this, "Field")
            }
            constructor({
                name: A,
                kind: B = s6A.FieldPosition.HEADER,
                values: Q = []
            }) {
                this.name = A, this.kind = B, this.values = Q
            }
            add(A) {
                this.values.push(A)
            }
            set(A) {
                this.values = A
            }
            remove(A) {
                this.values = this.values.filter((B) => B !== A)
            }
            toString() {
                return this.values.map((A) => A.includes(",") || A.includes(" ") ? `"${A}"` : A).join(", ")
            }
            get() {
                return this.values
            }
        },
        ho9 = class {
            constructor({
                fields: A = [],
                encoding: B = "utf-8"
            }) {
                this.entries = {}, A.forEach(this.setField.bind(this)), this.encoding = B
            }
            static {
                Ty(this, "Fields")
            }
            setField(A) {
                this.entries[A.name.toLowerCase()] = A
            }
            getField(A) {
                return this.entries[A.toLowerCase()]
            }
            removeField(A) {
                delete this.entries[A.toLowerCase()]
            }
            getByType(A) {
                return Object.values(this.entries).filter((B) => B.kind === A)
            }
        },
        go9 = class A {
            static {
                Ty(this, "HttpRequest")
            }
            constructor(B) {
                this.method = B.method || "GET", this.hostname = B.hostname || "localhost", this.port = B.port, this.query = B.query || {}, this.headers = B.headers || {}, this.body = B.body, this.protocol = B.protocol ? B.protocol.slice(-1) !== ":" ? `${B.protocol}:` : B.protocol : "https:", this.path = B.path ? B.path.charAt(0) !== "/" ? `/${B.path}` : B.path : "/", this.username = B.username, this.password = B.password, this.fragment = B.fragment
            }
            static clone(B) {
                let Q = new A({
                    ...B,
                    headers: {
                        ...B.headers
                    }
                });
                if (Q.query) Q.query = r6A(Q.query);
                return Q
            }
            static isInstance(B) {
                if (!B) return !1;
                let Q = B;
                return "method" in Q && "protocol" in Q && "hostname" in Q && "path" in Q && typeof Q.query === "object" && typeof Q.headers === "object"
            }
            clone() {
                return A.clone(this)
            }
        };

    function r6A(A) {
        return Object.keys(A).reduce((B, Q) => {
            let Z = A[Q];
            return {
                ...B,
                [Q]: Array.isArray(Z) ? [...Z] : Z
            }
        }, {})
    }
    Ty(r6A, "cloneQuery");
    var uo9 = class {
        static {
            Ty(this, "HttpResponse")
        }
        constructor(A) {
            this.statusCode = A.statusCode, this.reason = A.reason, this.headers = A.headers || {}, this.body = A.body
        }
        static isInstance(A) {
            if (!A) return !1;
            let B = A;
            return typeof B.statusCode === "number" && typeof B.headers === "object"
        }
    };

    function o6A(A) {
        return /^[a-z0-9][a-z0-9\.\-]*[a-z0-9]$/.test(A)
    }
    Ty(o6A, "isValidHostname")
});