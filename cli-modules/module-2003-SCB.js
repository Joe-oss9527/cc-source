var SCB = E((XB3, PCB) => {
    var {
        defineProperty: b_1,
        getOwnPropertyDescriptor: Na6,
        getOwnPropertyNames: La6
    } = Object, Ma6 = Object.prototype.hasOwnProperty, ex = (A, B) => b_1(A, "name", {
        value: B,
        configurable: !0
    }), Ra6 = (A, B) => {
        for (var Q in B) b_1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Oa6 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of La6(B))
                if (!Ma6.call(A, D) && D !== Q) b_1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Na6(B, D)) || Z.enumerable
                })
        }
        return A
    }, Ta6 = (A) => Oa6(b_1({}, "__esModule", {
        value: !0
    }), A), MCB = {};
    Ra6(MCB, {
        Field: () => ja6,
        Fields: () => ya6,
        HttpRequest: () => ka6,
        HttpResponse: () => _a6,
        IHttpRequest: () => RCB.HttpRequest,
        getHttpHandlerExtensionConfiguration: () => Pa6,
        isValidHostname: () => TCB,
        resolveHttpHandlerRuntimeConfig: () => Sa6
    });
    PCB.exports = Ta6(MCB);
    var Pa6 = ex((A) => {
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
        Sa6 = ex((A) => {
            return {
                httpHandler: A.httpHandler()
            }
        }, "resolveHttpHandlerRuntimeConfig"),
        RCB = SE0(),
        ja6 = class {
            static {
                ex(this, "Field")
            }
            constructor({
                name: A,
                kind: B = RCB.FieldPosition.HEADER,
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
        ya6 = class {
            constructor({
                fields: A = [],
                encoding: B = "utf-8"
            }) {
                this.entries = {}, A.forEach(this.setField.bind(this)), this.encoding = B
            }
            static {
                ex(this, "Fields")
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
        ka6 = class A {
            static {
                ex(this, "HttpRequest")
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
                if (Q.query) Q.query = OCB(Q.query);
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

    function OCB(A) {
        return Object.keys(A).reduce((B, Q) => {
            let Z = A[Q];
            return {
                ...B,
                [Q]: Array.isArray(Z) ? [...Z] : Z
            }
        }, {})
    }
    ex(OCB, "cloneQuery");
    var _a6 = class {
        static {
            ex(this, "HttpResponse")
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

    function TCB(A) {
        return /^[a-z0-9][a-z0-9\.\-]*[a-z0-9]$/.test(A)
    }
    ex(TCB, "isValidHostname")
});