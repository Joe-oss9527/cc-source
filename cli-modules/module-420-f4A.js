var f4A = E((O15, b4A) => {
    var {
        defineProperty: hC1,
        getOwnPropertyDescriptor: Ws9,
        getOwnPropertyNames: Js9
    } = Object, Xs9 = Object.prototype.hasOwnProperty, Oy = (A, B) => hC1(A, "name", {
        value: B,
        configurable: !0
    }), Vs9 = (A, B) => {
        for (var Q in B) hC1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Ks9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Js9(B))
                if (!Xs9.call(A, D) && D !== Q) hC1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Ws9(B, D)) || Z.enumerable
                })
        }
        return A
    }, Cs9 = (A) => Ks9(hC1({}, "__esModule", {
        value: !0
    }), A), k4A = {};
    Vs9(k4A, {
        Field: () => Es9,
        Fields: () => Us9,
        HttpRequest: () => ws9,
        HttpResponse: () => $s9,
        IHttpRequest: () => _4A.HttpRequest,
        getHttpHandlerExtensionConfiguration: () => Hs9,
        isValidHostname: () => v4A,
        resolveHttpHandlerRuntimeConfig: () => zs9
    });
    b4A.exports = Cs9(k4A);
    var Hs9 = Oy((A) => {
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
        zs9 = Oy((A) => {
            return {
                httpHandler: A.httpHandler()
            }
        }, "resolveHttpHandlerRuntimeConfig"),
        _4A = y4A(),
        Es9 = class {
            static {
                Oy(this, "Field")
            }
            constructor({
                name: A,
                kind: B = _4A.FieldPosition.HEADER,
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
        Us9 = class {
            constructor({
                fields: A = [],
                encoding: B = "utf-8"
            }) {
                this.entries = {}, A.forEach(this.setField.bind(this)), this.encoding = B
            }
            static {
                Oy(this, "Fields")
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
        ws9 = class A {
            static {
                Oy(this, "HttpRequest")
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
                if (Q.query) Q.query = x4A(Q.query);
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

    function x4A(A) {
        return Object.keys(A).reduce((B, Q) => {
            let Z = A[Q];
            return {
                ...B,
                [Q]: Array.isArray(Z) ? [...Z] : Z
            }
        }, {})
    }
    Oy(x4A, "cloneQuery");
    var $s9 = class {
        static {
            Oy(this, "HttpResponse")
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

    function v4A(A) {
        return /^[a-z0-9][a-z0-9\.\-]*[a-z0-9]$/.test(A)
    }
    Oy(v4A, "isValidHostname")
});