var tJ = E(($H5, H02) => {
    var {
        defineProperty: aq1,
        getOwnPropertyDescriptor: ZI4,
        getOwnPropertyNames: DI4
    } = Object, GI4 = Object.prototype.hasOwnProperty, D_ = (A, B) => aq1(A, "name", {
        value: B,
        configurable: !0
    }), FI4 = (A, B) => {
        for (var Q in B) aq1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, II4 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of DI4(B))
                if (!GI4.call(A, D) && D !== Q) aq1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = ZI4(B, D)) || Z.enumerable
                })
        }
        return A
    }, YI4 = (A) => II4(aq1({}, "__esModule", {
        value: !0
    }), A), X02 = {};
    FI4(X02, {
        Field: () => XI4,
        Fields: () => VI4,
        HttpRequest: () => KI4,
        HttpResponse: () => CI4,
        IHttpRequest: () => V02.HttpRequest,
        getHttpHandlerExtensionConfiguration: () => WI4,
        isValidHostname: () => C02,
        resolveHttpHandlerRuntimeConfig: () => JI4
    });
    H02.exports = YI4(X02);
    var WI4 = D_((A) => {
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
        JI4 = D_((A) => {
            return {
                httpHandler: A.httpHandler()
            }
        }, "resolveHttpHandlerRuntimeConfig"),
        V02 = e40(),
        XI4 = class {
            static {
                D_(this, "Field")
            }
            constructor({
                name: A,
                kind: B = V02.FieldPosition.HEADER,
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
        VI4 = class {
            constructor({
                fields: A = [],
                encoding: B = "utf-8"
            }) {
                this.entries = {}, A.forEach(this.setField.bind(this)), this.encoding = B
            }
            static {
                D_(this, "Fields")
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
        KI4 = class A {
            static {
                D_(this, "HttpRequest")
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
                if (Q.query) Q.query = K02(Q.query);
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

    function K02(A) {
        return Object.keys(A).reduce((B, Q) => {
            let Z = A[Q];
            return {
                ...B,
                [Q]: Array.isArray(Z) ? [...Z] : Z
            }
        }, {})
    }
    D_(K02, "cloneQuery");
    var CI4 = class {
        static {
            D_(this, "HttpResponse")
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

    function C02(A) {
        return /^[a-z0-9][a-z0-9\.\-]*[a-z0-9]$/.test(A)
    }
    D_(C02, "isValidHostname")
});