var Ch = E((oo8, me0) => {
    var {
        defineProperty: RK1,
        getOwnPropertyDescriptor: yb9,
        getOwnPropertyNames: kb9
    } = Object, _b9 = Object.prototype.hasOwnProperty, Ky = (A, B) => RK1(A, "name", {
        value: B,
        configurable: !0
    }), xb9 = (A, B) => {
        for (var Q in B) RK1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, vb9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of kb9(B))
                if (!_b9.call(A, D) && D !== Q) RK1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = yb9(B, D)) || Z.enumerable
                })
        }
        return A
    }, bb9 = (A) => vb9(RK1({}, "__esModule", {
        value: !0
    }), A), fe0 = {};
    xb9(fe0, {
        Field: () => gb9,
        Fields: () => ub9,
        HttpRequest: () => mb9,
        HttpResponse: () => db9,
        IHttpRequest: () => he0.HttpRequest,
        getHttpHandlerExtensionConfiguration: () => fb9,
        isValidHostname: () => ue0,
        resolveHttpHandlerRuntimeConfig: () => hb9
    });
    me0.exports = bb9(fe0);
    var fb9 = Ky((A) => {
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
        hb9 = Ky((A) => {
            return {
                httpHandler: A.httpHandler()
            }
        }, "resolveHttpHandlerRuntimeConfig"),
        he0 = Fn1(),
        gb9 = class {
            static {
                Ky(this, "Field")
            }
            constructor({
                name: A,
                kind: B = he0.FieldPosition.HEADER,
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
        ub9 = class {
            constructor({
                fields: A = [],
                encoding: B = "utf-8"
            }) {
                this.entries = {}, A.forEach(this.setField.bind(this)), this.encoding = B
            }
            static {
                Ky(this, "Fields")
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
        mb9 = class A {
            static {
                Ky(this, "HttpRequest")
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
                if (Q.query) Q.query = ge0(Q.query);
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

    function ge0(A) {
        return Object.keys(A).reduce((B, Q) => {
            let Z = A[Q];
            return {
                ...B,
                [Q]: Array.isArray(Z) ? [...Z] : Z
            }
        }, {})
    }
    Ky(ge0, "cloneQuery");
    var db9 = class {
        static {
            Ky(this, "HttpResponse")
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

    function ue0(A) {
        return /^[a-z0-9][a-z0-9\.\-]*[a-z0-9]$/.test(A)
    }
    Ky(ue0, "isValidHostname")
});