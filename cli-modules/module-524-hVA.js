var hVA = E((LB5, fVA) => {
    var {
        defineProperty: Jz1,
        getOwnPropertyDescriptor: mYQ,
        getOwnPropertyNames: dYQ
    } = Object, cYQ = Object.prototype.hasOwnProperty, by = (A, B) => Jz1(A, "name", {
        value: B,
        configurable: !0
    }), lYQ = (A, B) => {
        for (var Q in B) Jz1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, pYQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of dYQ(B))
                if (!cYQ.call(A, D) && D !== Q) Jz1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = mYQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, iYQ = (A) => pYQ(Jz1({}, "__esModule", {
        value: !0
    }), A), _VA = {};
    lYQ(_VA, {
        Field: () => sYQ,
        Fields: () => rYQ,
        HttpRequest: () => oYQ,
        HttpResponse: () => tYQ,
        IHttpRequest: () => xVA.HttpRequest,
        getHttpHandlerExtensionConfiguration: () => nYQ,
        isValidHostname: () => bVA,
        resolveHttpHandlerRuntimeConfig: () => aYQ
    });
    fVA.exports = iYQ(_VA);
    var nYQ = by((A) => {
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
        aYQ = by((A) => {
            return {
                httpHandler: A.httpHandler()
            }
        }, "resolveHttpHandlerRuntimeConfig"),
        xVA = kVA(),
        sYQ = class {
            static {
                by(this, "Field")
            }
            constructor({
                name: A,
                kind: B = xVA.FieldPosition.HEADER,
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
        rYQ = class {
            constructor({
                fields: A = [],
                encoding: B = "utf-8"
            }) {
                this.entries = {}, A.forEach(this.setField.bind(this)), this.encoding = B
            }
            static {
                by(this, "Fields")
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
        oYQ = class A {
            static {
                by(this, "HttpRequest")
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
                if (Q.query) Q.query = vVA(Q.query);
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

    function vVA(A) {
        return Object.keys(A).reduce((B, Q) => {
            let Z = A[Q];
            return {
                ...B,
                [Q]: Array.isArray(Z) ? [...Z] : Z
            }
        }, {})
    }
    by(vVA, "cloneQuery");
    var tYQ = class {
        static {
            by(this, "HttpResponse")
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

    function bVA(A) {
        return /^[a-z0-9][a-z0-9\.\-]*[a-z0-9]$/.test(A)
    }
    by(bVA, "isValidHostname")
});