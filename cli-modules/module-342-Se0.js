var Se0 = E((io8, Pe0) => {
    var {
        defineProperty: NK1,
        getOwnPropertyDescriptor: Vb9,
        getOwnPropertyNames: Kb9
    } = Object, Cb9 = Object.prototype.hasOwnProperty, Vy = (A, B) => NK1(A, "name", {
        value: B,
        configurable: !0
    }), Hb9 = (A, B) => {
        for (var Q in B) NK1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, zb9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Kb9(B))
                if (!Cb9.call(A, D) && D !== Q) NK1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Vb9(B, D)) || Z.enumerable
                })
        }
        return A
    }, Eb9 = (A) => zb9(NK1({}, "__esModule", {
        value: !0
    }), A), Me0 = {};
    Hb9(Me0, {
        Field: () => $b9,
        Fields: () => qb9,
        HttpRequest: () => Nb9,
        HttpResponse: () => Lb9,
        IHttpRequest: () => Re0.HttpRequest,
        getHttpHandlerExtensionConfiguration: () => Ub9,
        isValidHostname: () => Te0,
        resolveHttpHandlerRuntimeConfig: () => wb9
    });
    Pe0.exports = Eb9(Me0);
    var Ub9 = Vy((A) => {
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
        wb9 = Vy((A) => {
            return {
                httpHandler: A.httpHandler()
            }
        }, "resolveHttpHandlerRuntimeConfig"),
        Re0 = Le0(),
        $b9 = class {
            static {
                Vy(this, "Field")
            }
            constructor({
                name: A,
                kind: B = Re0.FieldPosition.HEADER,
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
        qb9 = class {
            constructor({
                fields: A = [],
                encoding: B = "utf-8"
            }) {
                this.entries = {}, A.forEach(this.setField.bind(this)), this.encoding = B
            }
            static {
                Vy(this, "Fields")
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
        Nb9 = class A {
            static {
                Vy(this, "HttpRequest")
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
                if (Q.query) Q.query = Oe0(Q.query);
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

    function Oe0(A) {
        return Object.keys(A).reduce((B, Q) => {
            let Z = A[Q];
            return {
                ...B,
                [Q]: Array.isArray(Z) ? [...Z] : Z
            }
        }, {})
    }
    Vy(Oe0, "cloneQuery");
    var Lb9 = class {
        static {
            Vy(this, "HttpResponse")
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

    function Te0(A) {
        return /^[a-z0-9][a-z0-9\.\-]*[a-z0-9]$/.test(A)
    }
    Vy(Te0, "isValidHostname")
});