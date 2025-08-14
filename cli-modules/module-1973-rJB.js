var rJB = E((C23, sJB) => {
    var {
        defineProperty: W_1,
        getOwnPropertyDescriptor: oc6,
        getOwnPropertyNames: tc6
    } = Object, ec6 = Object.prototype.hasOwnProperty, ox = (A, B) => W_1(A, "name", {
        value: B,
        configurable: !0
    }), Al6 = (A, B) => {
        for (var Q in B) W_1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Bl6 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of tc6(B))
                if (!ec6.call(A, D) && D !== Q) W_1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = oc6(B, D)) || Z.enumerable
                })
        }
        return A
    }, Ql6 = (A) => Bl6(W_1({}, "__esModule", {
        value: !0
    }), A), pJB = {};
    Al6(pJB, {
        Field: () => Gl6,
        Fields: () => Fl6,
        HttpRequest: () => Il6,
        HttpResponse: () => Yl6,
        IHttpRequest: () => iJB.HttpRequest,
        getHttpHandlerExtensionConfiguration: () => Zl6,
        isValidHostname: () => aJB,
        resolveHttpHandlerRuntimeConfig: () => Dl6
    });
    sJB.exports = Ql6(pJB);
    var Zl6 = ox((A) => {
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
        Dl6 = ox((A) => {
            return {
                httpHandler: A.httpHandler()
            }
        }, "resolveHttpHandlerRuntimeConfig"),
        iJB = lJB(),
        Gl6 = class {
            static {
                ox(this, "Field")
            }
            constructor({
                name: A,
                kind: B = iJB.FieldPosition.HEADER,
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
        Fl6 = class {
            constructor({
                fields: A = [],
                encoding: B = "utf-8"
            }) {
                this.entries = {}, A.forEach(this.setField.bind(this)), this.encoding = B
            }
            static {
                ox(this, "Fields")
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
        Il6 = class A {
            static {
                ox(this, "HttpRequest")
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
                if (Q.query) Q.query = nJB(Q.query);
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

    function nJB(A) {
        return Object.keys(A).reduce((B, Q) => {
            let Z = A[Q];
            return {
                ...B,
                [Q]: Array.isArray(Z) ? [...Z] : Z
            }
        }, {})
    }
    ox(nJB, "cloneQuery");
    var Yl6 = class {
        static {
            ox(this, "HttpResponse")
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

    function aJB(A) {
        return /^[a-z0-9][a-z0-9\.\-]*[a-z0-9]$/.test(A)
    }
    ox(aJB, "isValidHostname")
});