var kGB = E((VA3, yGB) => {
    var {
        defineProperty: Kk1,
        getOwnPropertyDescriptor: Xb6,
        getOwnPropertyNames: Vb6
    } = Object, Kb6 = Object.prototype.hasOwnProperty, ix = (A, B) => Kk1(A, "name", {
        value: B,
        configurable: !0
    }), Cb6 = (A, B) => {
        for (var Q in B) Kk1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Hb6 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Vb6(B))
                if (!Kb6.call(A, D) && D !== Q) Kk1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Xb6(B, D)) || Z.enumerable
                })
        }
        return A
    }, zb6 = (A) => Hb6(Kk1({}, "__esModule", {
        value: !0
    }), A), TGB = {};
    Cb6(TGB, {
        Field: () => wb6,
        Fields: () => $b6,
        HttpRequest: () => qb6,
        HttpResponse: () => Nb6,
        IHttpRequest: () => PGB.HttpRequest,
        getHttpHandlerExtensionConfiguration: () => Eb6,
        isValidHostname: () => jGB,
        resolveHttpHandlerRuntimeConfig: () => Ub6
    });
    yGB.exports = zb6(TGB);
    var Eb6 = ix((A) => {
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
        Ub6 = ix((A) => {
            return {
                httpHandler: A.httpHandler()
            }
        }, "resolveHttpHandlerRuntimeConfig"),
        PGB = OGB(),
        wb6 = class {
            static {
                ix(this, "Field")
            }
            constructor({
                name: A,
                kind: B = PGB.FieldPosition.HEADER,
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
        $b6 = class {
            constructor({
                fields: A = [],
                encoding: B = "utf-8"
            }) {
                this.entries = {}, A.forEach(this.setField.bind(this)), this.encoding = B
            }
            static {
                ix(this, "Fields")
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
        qb6 = class A {
            static {
                ix(this, "HttpRequest")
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
                if (Q.query) Q.query = SGB(Q.query);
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

    function SGB(A) {
        return Object.keys(A).reduce((B, Q) => {
            let Z = A[Q];
            return {
                ...B,
                [Q]: Array.isArray(Z) ? [...Z] : Z
            }
        }, {})
    }
    ix(SGB, "cloneQuery");
    var Nb6 = class {
        static {
            ix(this, "HttpResponse")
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

    function jGB(A) {
        return /^[a-z0-9][a-z0-9\.\-]*[a-z0-9]$/.test(A)
    }
    ix(jGB, "isValidHostname")
});