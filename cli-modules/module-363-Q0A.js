var Q0A = E((wt8, B0A) => {
    var {
        defineProperty: _K1,
        getOwnPropertyDescriptor: Ch9,
        getOwnPropertyNames: Hh9
    } = Object, zh9 = Object.prototype.hasOwnProperty, Hy = (A, B) => _K1(A, "name", {
        value: B,
        configurable: !0
    }), Eh9 = (A, B) => {
        for (var Q in B) _K1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Uh9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Hh9(B))
                if (!zh9.call(A, D) && D !== Q) _K1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Ch9(B, D)) || Z.enumerable
                })
        }
        return A
    }, wh9 = (A) => Uh9(_K1({}, "__esModule", {
        value: !0
    }), A), o1A = {};
    Eh9(o1A, {
        Field: () => Nh9,
        Fields: () => Lh9,
        HttpRequest: () => Mh9,
        HttpResponse: () => Rh9,
        IHttpRequest: () => t1A.HttpRequest,
        getHttpHandlerExtensionConfiguration: () => $h9,
        isValidHostname: () => A0A,
        resolveHttpHandlerRuntimeConfig: () => qh9
    });
    B0A.exports = wh9(o1A);
    var $h9 = Hy((A) => {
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
        qh9 = Hy((A) => {
            return {
                httpHandler: A.httpHandler()
            }
        }, "resolveHttpHandlerRuntimeConfig"),
        t1A = r1A(),
        Nh9 = class {
            static {
                Hy(this, "Field")
            }
            constructor({
                name: A,
                kind: B = t1A.FieldPosition.HEADER,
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
        Lh9 = class {
            constructor({
                fields: A = [],
                encoding: B = "utf-8"
            }) {
                this.entries = {}, A.forEach(this.setField.bind(this)), this.encoding = B
            }
            static {
                Hy(this, "Fields")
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
        Mh9 = class A {
            static {
                Hy(this, "HttpRequest")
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
                if (Q.query) Q.query = e1A(Q.query);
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

    function e1A(A) {
        return Object.keys(A).reduce((B, Q) => {
            let Z = A[Q];
            return {
                ...B,
                [Q]: Array.isArray(Z) ? [...Z] : Z
            }
        }, {})
    }
    Hy(e1A, "cloneQuery");
    var Rh9 = class {
        static {
            Hy(this, "HttpResponse")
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

    function A0A(A) {
        return /^[a-z0-9][a-z0-9\.\-]*[a-z0-9]$/.test(A)
    }
    Hy(A0A, "isValidHostname")
});