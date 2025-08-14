var u0A = E((jt8, g0A) => {
    var {
        defineProperty: hK1,
        getOwnPropertyDescriptor: wg9,
        getOwnPropertyNames: $g9
    } = Object, qg9 = Object.prototype.hasOwnProperty, zy = (A, B) => hK1(A, "name", {
        value: B,
        configurable: !0
    }), Ng9 = (A, B) => {
        for (var Q in B) hK1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Lg9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of $g9(B))
                if (!qg9.call(A, D) && D !== Q) hK1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = wg9(B, D)) || Z.enumerable
                })
        }
        return A
    }, Mg9 = (A) => Lg9(hK1({}, "__esModule", {
        value: !0
    }), A), v0A = {};
    Ng9(v0A, {
        Field: () => Tg9,
        Fields: () => Pg9,
        HttpRequest: () => Sg9,
        HttpResponse: () => jg9,
        IHttpRequest: () => b0A.HttpRequest,
        getHttpHandlerExtensionConfiguration: () => Rg9,
        isValidHostname: () => h0A,
        resolveHttpHandlerRuntimeConfig: () => Og9
    });
    g0A.exports = Mg9(v0A);
    var Rg9 = zy((A) => {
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
        Og9 = zy((A) => {
            return {
                httpHandler: A.httpHandler()
            }
        }, "resolveHttpHandlerRuntimeConfig"),
        b0A = x0A(),
        Tg9 = class {
            static {
                zy(this, "Field")
            }
            constructor({
                name: A,
                kind: B = b0A.FieldPosition.HEADER,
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
        Pg9 = class {
            constructor({
                fields: A = [],
                encoding: B = "utf-8"
            }) {
                this.entries = {}, A.forEach(this.setField.bind(this)), this.encoding = B
            }
            static {
                zy(this, "Fields")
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
        Sg9 = class A {
            static {
                zy(this, "HttpRequest")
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
                if (Q.query) Q.query = f0A(Q.query);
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

    function f0A(A) {
        return Object.keys(A).reduce((B, Q) => {
            let Z = A[Q];
            return {
                ...B,
                [Q]: Array.isArray(Z) ? [...Z] : Z
            }
        }, {})
    }
    zy(f0A, "cloneQuery");
    var jg9 = class {
        static {
            zy(this, "HttpResponse")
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

    function h0A(A) {
        return /^[a-z0-9][a-z0-9\.\-]*[a-z0-9]$/.test(A)
    }
    zy(h0A, "isValidHostname")
});