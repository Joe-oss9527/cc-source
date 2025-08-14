var CKA = E((jB5, KKA) => {
    var {
        defineProperty: zz1,
        getOwnPropertyDescriptor: jWQ,
        getOwnPropertyNames: yWQ
    } = Object, kWQ = Object.prototype.hasOwnProperty, fy = (A, B) => zz1(A, "name", {
        value: B,
        configurable: !0
    }), _WQ = (A, B) => {
        for (var Q in B) zz1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, xWQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of yWQ(B))
                if (!kWQ.call(A, D) && D !== Q) zz1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = jWQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, vWQ = (A) => xWQ(zz1({}, "__esModule", {
        value: !0
    }), A), WKA = {};
    _WQ(WKA, {
        Field: () => hWQ,
        Fields: () => gWQ,
        HttpRequest: () => uWQ,
        HttpResponse: () => mWQ,
        IHttpRequest: () => JKA.HttpRequest,
        getHttpHandlerExtensionConfiguration: () => bWQ,
        isValidHostname: () => VKA,
        resolveHttpHandlerRuntimeConfig: () => fWQ
    });
    KKA.exports = vWQ(WKA);
    var bWQ = fy((A) => {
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
        fWQ = fy((A) => {
            return {
                httpHandler: A.httpHandler()
            }
        }, "resolveHttpHandlerRuntimeConfig"),
        JKA = YKA(),
        hWQ = class {
            static {
                fy(this, "Field")
            }
            constructor({
                name: A,
                kind: B = JKA.FieldPosition.HEADER,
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
        gWQ = class {
            constructor({
                fields: A = [],
                encoding: B = "utf-8"
            }) {
                this.entries = {}, A.forEach(this.setField.bind(this)), this.encoding = B
            }
            static {
                fy(this, "Fields")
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
        uWQ = class A {
            static {
                fy(this, "HttpRequest")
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
                if (Q.query) Q.query = XKA(Q.query);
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

    function XKA(A) {
        return Object.keys(A).reduce((B, Q) => {
            let Z = A[Q];
            return {
                ...B,
                [Q]: Array.isArray(Z) ? [...Z] : Z
            }
        }, {})
    }
    fy(XKA, "cloneQuery");
    var mWQ = class {
        static {
            fy(this, "HttpResponse")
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

    function VKA(A) {
        return /^[a-z0-9][a-z0-9\.\-]*[a-z0-9]$/.test(A)
    }
    fy(VKA, "isValidHostname")
});