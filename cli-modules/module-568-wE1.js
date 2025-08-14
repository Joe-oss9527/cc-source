var wE1 = E((o95, I$A) => {
    var {
        defineProperty: UE1,
        getOwnPropertyDescriptor: _UQ,
        getOwnPropertyNames: xUQ
    } = Object, vUQ = Object.prototype.hasOwnProperty, dy = (A, B) => UE1(A, "name", {
        value: B,
        configurable: !0
    }), bUQ = (A, B) => {
        for (var Q in B) UE1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, fUQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of xUQ(B))
                if (!vUQ.call(A, D) && D !== Q) UE1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = _UQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, hUQ = (A) => fUQ(UE1({}, "__esModule", {
        value: !0
    }), A), Z$A = {};
    bUQ(Z$A, {
        Field: () => mUQ,
        Fields: () => dUQ,
        HttpRequest: () => cUQ,
        HttpResponse: () => lUQ,
        IHttpRequest: () => D$A.HttpRequest,
        getHttpHandlerExtensionConfiguration: () => gUQ,
        isValidHostname: () => F$A,
        resolveHttpHandlerRuntimeConfig: () => uUQ
    });
    I$A.exports = hUQ(Z$A);
    var gUQ = dy((A) => {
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
        uUQ = dy((A) => {
            return {
                httpHandler: A.httpHandler()
            }
        }, "resolveHttpHandlerRuntimeConfig"),
        D$A = Je1(),
        mUQ = class {
            static {
                dy(this, "Field")
            }
            constructor({
                name: A,
                kind: B = D$A.FieldPosition.HEADER,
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
        dUQ = class {
            constructor({
                fields: A = [],
                encoding: B = "utf-8"
            }) {
                this.entries = {}, A.forEach(this.setField.bind(this)), this.encoding = B
            }
            static {
                dy(this, "Fields")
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
        cUQ = class A {
            static {
                dy(this, "HttpRequest")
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
                if (Q.query) Q.query = G$A(Q.query);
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

    function G$A(A) {
        return Object.keys(A).reduce((B, Q) => {
            let Z = A[Q];
            return {
                ...B,
                [Q]: Array.isArray(Z) ? [...Z] : Z
            }
        }, {})
    }
    dy(G$A, "cloneQuery");
    var lUQ = class {
        static {
            dy(this, "HttpResponse")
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

    function F$A(A) {
        return /^[a-z0-9][a-z0-9\.\-]*[a-z0-9]$/.test(A)
    }
    dy(F$A, "isValidHostname")
});