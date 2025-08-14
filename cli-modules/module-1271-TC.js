var TC = E((z$5, SV2) => {
    var {
        defineProperty: IM1,
        getOwnPropertyDescriptor: Jx4,
        getOwnPropertyNames: Xx4
    } = Object, Vx4 = Object.prototype.hasOwnProperty, M_ = (A, B) => IM1(A, "name", {
        value: B,
        configurable: !0
    }), Kx4 = (A, B) => {
        for (var Q in B) IM1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Cx4 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Xx4(B))
                if (!Vx4.call(A, D) && D !== Q) IM1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Jx4(B, D)) || Z.enumerable
                })
        }
        return A
    }, Hx4 = (A) => Cx4(IM1({}, "__esModule", {
        value: !0
    }), A), RV2 = {};
    Kx4(RV2, {
        Field: () => Ux4,
        Fields: () => wx4,
        HttpRequest: () => $x4,
        HttpResponse: () => qx4,
        IHttpRequest: () => OV2.HttpRequest,
        getHttpHandlerExtensionConfiguration: () => zx4,
        isValidHostname: () => PV2,
        resolveHttpHandlerRuntimeConfig: () => Ex4
    });
    SV2.exports = Hx4(RV2);
    var zx4 = M_((A) => {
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
        Ex4 = M_((A) => {
            return {
                httpHandler: A.httpHandler()
            }
        }, "resolveHttpHandlerRuntimeConfig"),
        OV2 = UZ0(),
        Ux4 = class {
            static {
                M_(this, "Field")
            }
            constructor({
                name: A,
                kind: B = OV2.FieldPosition.HEADER,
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
        wx4 = class {
            constructor({
                fields: A = [],
                encoding: B = "utf-8"
            }) {
                this.entries = {}, A.forEach(this.setField.bind(this)), this.encoding = B
            }
            static {
                M_(this, "Fields")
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
        $x4 = class A {
            static {
                M_(this, "HttpRequest")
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
                if (Q.query) Q.query = TV2(Q.query);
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

    function TV2(A) {
        return Object.keys(A).reduce((B, Q) => {
            let Z = A[Q];
            return {
                ...B,
                [Q]: Array.isArray(Z) ? [...Z] : Z
            }
        }, {})
    }
    M_(TV2, "cloneQuery");
    var qx4 = class {
        static {
            M_(this, "HttpResponse")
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

    function PV2(A) {
        return /^[a-z0-9][a-z0-9\.\-]*[a-z0-9]$/.test(A)
    }
    M_(PV2, "isValidHostname")
});