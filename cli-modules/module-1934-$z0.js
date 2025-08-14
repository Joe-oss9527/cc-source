var $z0 = E((LA3, wFB) => {
    var {
        defineProperty: qk1,
        getOwnPropertyDescriptor: Hf6,
        getOwnPropertyNames: zf6
    } = Object, Ef6 = Object.prototype.hasOwnProperty, nx = (A, B) => qk1(A, "name", {
        value: B,
        configurable: !0
    }), Uf6 = (A, B) => {
        for (var Q in B) qk1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, wf6 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of zf6(B))
                if (!Ef6.call(A, D) && D !== Q) qk1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Hf6(B, D)) || Z.enumerable
                })
        }
        return A
    }, $f6 = (A) => wf6(qk1({}, "__esModule", {
        value: !0
    }), A), VFB = {};
    Uf6(VFB, {
        Field: () => Mf6,
        Fields: () => Rf6,
        HttpRequest: () => Of6,
        HttpResponse: () => Tf6,
        getHttpHandlerExtensionConfiguration: () => qf6,
        isValidHostname: () => UFB,
        resolveHttpHandlerRuntimeConfig: () => Nf6
    });
    wFB.exports = $f6(VFB);
    var qf6 = nx((A) => {
            let B = A.httpHandler;
            return {
                setHttpHandler(Q) {
                    B = Q
                },
                httpHandler() {
                    return B
                },
                updateHttpClientConfig(Q, Z) {
                    B.updateHttpClientConfig(Q, Z)
                },
                httpHandlerConfigs() {
                    return B.httpHandlerConfigs()
                }
            }
        }, "getHttpHandlerExtensionConfiguration"),
        Nf6 = nx((A) => {
            return {
                httpHandler: A.httpHandler()
            }
        }, "resolveHttpHandlerRuntimeConfig"),
        Lf6 = wz0(),
        KFB = class A {
            constructor({
                name: B,
                kind: Q = Lf6.FieldPosition.HEADER,
                values: Z = []
            }) {
                this.name = B, this.kind = Q, this.values = Z
            }
            add(B) {
                this.values.push(B)
            }
            set(B) {
                this.values = B
            }
            remove(B) {
                this.values = this.values.filter((Q) => Q !== B)
            }
            toString() {
                return this.values.map((B) => B.includes(",") || B.includes(" ") ? `"${B}"` : B).join(", ")
            }
            get() {
                return this.values
            }
        };
    nx(KFB, "Field");
    var Mf6 = KFB,
        CFB = class A {
            constructor({
                fields: B = [],
                encoding: Q = "utf-8"
            }) {
                this.entries = {}, B.forEach(this.setField.bind(this)), this.encoding = Q
            }
            setField(B) {
                this.entries[B.name.toLowerCase()] = B
            }
            getField(B) {
                return this.entries[B.toLowerCase()]
            }
            removeField(B) {
                delete this.entries[B.toLowerCase()]
            }
            getByType(B) {
                return Object.values(this.entries).filter((Q) => Q.kind === B)
            }
        };
    nx(CFB, "Fields");
    var Rf6 = CFB,
        HFB = class A {
            constructor(B) {
                this.method = B.method || "GET", this.hostname = B.hostname || "localhost", this.port = B.port, this.query = B.query || {}, this.headers = B.headers || {}, this.body = B.body, this.protocol = B.protocol ? B.protocol.slice(-1) !== ":" ? `${B.protocol}:` : B.protocol : "https:", this.path = B.path ? B.path.charAt(0) !== "/" ? `/${B.path}` : B.path : "/", this.username = B.username, this.password = B.password, this.fragment = B.fragment
            }
            static isInstance(B) {
                if (!B) return !1;
                let Q = B;
                return "method" in Q && "protocol" in Q && "hostname" in Q && "path" in Q && typeof Q.query === "object" && typeof Q.headers === "object"
            }
            clone() {
                let B = new A({
                    ...this,
                    headers: {
                        ...this.headers
                    }
                });
                if (B.query) B.query = zFB(B.query);
                return B
            }
        };
    nx(HFB, "HttpRequest");
    var Of6 = HFB;

    function zFB(A) {
        return Object.keys(A).reduce((B, Q) => {
            let Z = A[Q];
            return {
                ...B,
                [Q]: Array.isArray(Z) ? [...Z] : Z
            }
        }, {})
    }
    nx(zFB, "cloneQuery");
    var EFB = class A {
        constructor(B) {
            this.statusCode = B.statusCode, this.reason = B.reason, this.headers = B.headers || {}, this.body = B.body
        }
        static isInstance(B) {
            if (!B) return !1;
            let Q = B;
            return typeof Q.statusCode === "number" && typeof Q.headers === "object"
        }
    };
    nx(EFB, "HttpResponse");
    var Tf6 = EFB;

    function UFB(A) {
        return /^[a-z0-9][a-z0-9\.\-]*[a-z0-9]$/.test(A)
    }
    nx(UFB, "isValidHostname")
});