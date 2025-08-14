var xV = E((fE5, Q72) => {
    var {
        defineProperty: eN1,
        getOwnPropertyDescriptor: x$4,
        getOwnPropertyNames: v$4
    } = Object, b$4 = Object.prototype.hasOwnProperty, H_ = (A, B) => eN1(A, "name", {
        value: B,
        configurable: !0
    }), f$4 = (A, B) => {
        for (var Q in B) eN1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, h$4 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of v$4(B))
                if (!b$4.call(A, D) && D !== Q) eN1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = x$4(B, D)) || Z.enumerable
                })
        }
        return A
    }, g$4 = (A) => h$4(eN1({}, "__esModule", {
        value: !0
    }), A), t32 = {};
    f$4(t32, {
        Field: () => d$4,
        Fields: () => c$4,
        HttpRequest: () => l$4,
        HttpResponse: () => p$4,
        IHttpRequest: () => e32.HttpRequest,
        getHttpHandlerExtensionConfiguration: () => u$4,
        isValidHostname: () => B72,
        resolveHttpHandlerRuntimeConfig: () => m$4
    });
    Q72.exports = g$4(t32);
    var u$4 = H_((A) => {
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
        m$4 = H_((A) => {
            return {
                httpHandler: A.httpHandler()
            }
        }, "resolveHttpHandlerRuntimeConfig"),
        e32 = t50(),
        d$4 = class {
            static {
                H_(this, "Field")
            }
            constructor({
                name: A,
                kind: B = e32.FieldPosition.HEADER,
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
        c$4 = class {
            constructor({
                fields: A = [],
                encoding: B = "utf-8"
            }) {
                this.entries = {}, A.forEach(this.setField.bind(this)), this.encoding = B
            }
            static {
                H_(this, "Fields")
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
        l$4 = class A {
            static {
                H_(this, "HttpRequest")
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
                if (Q.query) Q.query = A72(Q.query);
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

    function A72(A) {
        return Object.keys(A).reduce((B, Q) => {
            let Z = A[Q];
            return {
                ...B,
                [Q]: Array.isArray(Z) ? [...Z] : Z
            }
        }, {})
    }
    H_(A72, "cloneQuery");
    var p$4 = class {
        static {
            H_(this, "HttpResponse")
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

    function B72(A) {
        return /^[a-z0-9][a-z0-9\.\-]*[a-z0-9]$/.test(A)
    }
    H_(B72, "isValidHostname")
});