var C5A = E((H05, $s1) => {
    var {
        defineProperty: ZH1,
        getOwnPropertyDescriptor: Se9,
        getOwnPropertyNames: je9
    } = Object, ye9 = Object.prototype.hasOwnProperty, $8 = (A, B) => ZH1(A, "name", {
        value: B,
        configurable: !0
    }), ke9 = (A, B) => {
        for (var Q in B) ZH1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Hs1 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of je9(B))
                if (!ye9.call(A, D) && D !== Q) ZH1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Se9(B, D)) || Z.enumerable
                })
        }
        return A
    }, _e9 = (A, B, Q) => (Hs1(A, B, "default"), Q && Hs1(Q, B, "default")), xe9 = (A) => Hs1(ZH1({}, "__esModule", {
        value: !0
    }), A), Us1 = {};
    ke9(Us1, {
        Client: () => ve9,
        Command: () => Y5A,
        NoOpLogger: () => te9,
        SENSITIVE_STRING: () => fe9,
        ServiceException: () => ge9,
        _json: () => Es1,
        collectBody: () => Cs1.collectBody,
        convertMap: () => ee9,
        createAggregatedClient: () => he9,
        decorateServiceException: () => W5A,
        emitWarningIfUnsupportedVersion: () => ce9,
        extendedEncodeURIComponent: () => Cs1.extendedEncodeURIComponent,
        getArrayIfSingleItem: () => re9,
        getDefaultClientConfiguration: () => ae9,
        getDefaultExtensionConfiguration: () => X5A,
        getValueFromTextNode: () => V5A,
        isSerializableHeaderValue: () => oe9,
        loadConfigsForDefaultMode: () => de9,
        map: () => ws1,
        resolveDefaultRuntimeConfig: () => se9,
        resolvedPath: () => Cs1.resolvedPath,
        serializeDateTime: () => G1Q,
        serializeFloat: () => D1Q,
        take: () => A1Q,
        throwDefaultError: () => J5A,
        withBaseException: () => ue9
    });
    $s1.exports = xe9(Us1);
    var I5A = Jw(),
        ve9 = class {
            constructor(A) {
                this.config = A, this.middlewareStack = I5A.constructStack()
            }
            static {
                $8(this, "Client")
            }
            send(A, B, Q) {
                let Z = typeof B !== "function" ? B : void 0,
                    D = typeof B === "function" ? B : Q,
                    G = Z === void 0 && this.config.cacheMiddleware === !0,
                    F;
                if (G) {
                    if (!this.handlers) this.handlers = new WeakMap;
                    let I = this.handlers;
                    if (I.has(A.constructor)) F = I.get(A.constructor);
                    else F = A.resolveMiddleware(this.middlewareStack, this.config, Z), I.set(A.constructor, F)
                } else delete this.handlers, F = A.resolveMiddleware(this.middlewareStack, this.config, Z);
                if (D) F(A).then((I) => D(null, I.output), (I) => D(I)).catch(() => {});
                else return F(A).then((I) => I.output)
            }
            destroy() {
                this.config?.requestHandler?.destroy?.(), delete this.handlers
            }
        },
        Cs1 = T6(),
        zs1 = Bs1(),
        Y5A = class {
            constructor() {
                this.middlewareStack = I5A.constructStack()
            }
            static {
                $8(this, "Command")
            }
            static classBuilder() {
                return new be9
            }
            resolveMiddlewareWithContext(A, B, Q, {
                middlewareFn: Z,
                clientName: D,
                commandName: G,
                inputFilterSensitiveLog: F,
                outputFilterSensitiveLog: I,
                smithyContext: Y,
                additionalContext: W,
                CommandCtor: J
            }) {
                for (let H of Z.bind(this)(J, A, B, Q)) this.middlewareStack.use(H);
                let X = A.concat(this.middlewareStack),
                    {
                        logger: V
                    } = B,
                    K = {
                        logger: V,
                        clientName: D,
                        commandName: G,
                        inputFilterSensitiveLog: F,
                        outputFilterSensitiveLog: I,
                        [zs1.SMITHY_CONTEXT_KEY]: {
                            commandInstance: this,
                            ...Y
                        },
                        ...W
                    },
                    {
                        requestHandler: C
                    } = B;
                return X.resolve((H) => C.handle(H.request, Q || {}), K)
            }
        },
        be9 = class {
            constructor() {
                this._init = () => {}, this._ep = {}, this._middlewareFn = () => [], this._commandName = "", this._clientName = "", this._additionalContext = {}, this._smithyContext = {}, this._inputFilterSensitiveLog = (A) => A, this._outputFilterSensitiveLog = (A) => A, this._serializer = null, this._deserializer = null
            }
            static {
                $8(this, "ClassBuilder")
            }
            init(A) {
                this._init = A
            }
            ep(A) {
                return this._ep = A, this
            }
            m(A) {
                return this._middlewareFn = A, this
            }
            s(A, B, Q = {}) {
                return this._smithyContext = {
                    service: A,
                    operation: B,
                    ...Q
                }, this
            }
            c(A = {}) {
                return this._additionalContext = A, this
            }
            n(A, B) {
                return this._clientName = A, this._commandName = B, this
            }
            f(A = (Q) => Q, B = (Q) => Q) {
                return this._inputFilterSensitiveLog = A, this._outputFilterSensitiveLog = B, this
            }
            ser(A) {
                return this._serializer = A, this
            }
            de(A) {
                return this._deserializer = A, this
            }
            sc(A) {
                return this._operationSchema = A, this._smithyContext.operationSchema = A, this
            }
            build() {
                let A = this,
                    B;
                return B = class extends Y5A {
                    constructor(...[Q]) {
                        super();
                        this.serialize = A._serializer, this.deserialize = A._deserializer, this.input = Q ?? {}, A._init(this), this.schema = A._operationSchema
                    }
                    static {
                        $8(this, "CommandRef")
                    }
                    static getEndpointParameterInstructions() {
                        return A._ep
                    }
                    resolveMiddleware(Q, Z, D) {
                        return this.resolveMiddlewareWithContext(Q, Z, D, {
                            CommandCtor: B,
                            middlewareFn: A._middlewareFn,
                            clientName: A._clientName,
                            commandName: A._commandName,
                            inputFilterSensitiveLog: A._inputFilterSensitiveLog,
                            outputFilterSensitiveLog: A._outputFilterSensitiveLog,
                            smithyContext: A._smithyContext,
                            additionalContext: A._additionalContext
                        })
                    }
                }
            }
        },
        fe9 = "***SensitiveInformation***",
        he9 = $8((A, B) => {
            for (let Q of Object.keys(A)) {
                let Z = A[Q],
                    D = $8(async function(F, I, Y) {
                        let W = new Z(F);
                        if (typeof I === "function") this.send(W, I);
                        else if (typeof Y === "function") {
                            if (typeof I !== "object") throw new Error(`Expected http options but got ${typeof I}`);
                            this.send(W, I || {}, Y)
                        } else return this.send(W, I)
                    }, "methodImpl"),
                    G = (Q[0].toLowerCase() + Q.slice(1)).replace(/Command$/, "");
                B.prototype[G] = D
            }
        }, "createAggregatedClient"),
        ge9 = class A extends Error {
            static {
                $8(this, "ServiceException")
            }
            constructor(B) {
                super(B.message);
                Object.setPrototypeOf(this, Object.getPrototypeOf(this).constructor.prototype), this.name = B.name, this.$fault = B.$fault, this.$metadata = B.$metadata
            }
            static isInstance(B) {
                if (!B) return !1;
                let Q = B;
                return A.prototype.isPrototypeOf(Q) || Boolean(Q.$fault) && Boolean(Q.$metadata) && (Q.$fault === "client" || Q.$fault === "server")
            }
            static[Symbol.hasInstance](B) {
                if (!B) return !1;
                let Q = B;
                if (this === A) return A.isInstance(B);
                if (A.isInstance(B)) {
                    if (Q.name && this.name) return this.prototype.isPrototypeOf(B) || Q.name === this.name;
                    return this.prototype.isPrototypeOf(B)
                }
                return !1
            }
        },
        W5A = $8((A, B = {}) => {
            Object.entries(B).filter(([, Z]) => Z !== void 0).forEach(([Z, D]) => {
                if (A[Z] == null || A[Z] === "") A[Z] = D
            });
            let Q = A.message || A.Message || "UnknownError";
            return A.message = Q, delete A.Message, A
        }, "decorateServiceException"),
        J5A = $8(({
            output: A,
            parsedBody: B,
            exceptionCtor: Q,
            errorCode: Z
        }) => {
            let D = me9(A),
                G = D.httpStatusCode ? D.httpStatusCode + "" : void 0,
                F = new Q({
                    name: B?.code || B?.Code || Z || G || "UnknownError",
                    $fault: "client",
                    $metadata: D
                });
            throw W5A(F, B)
        }, "throwDefaultError"),
        ue9 = $8((A) => {
            return ({
                output: B,
                parsedBody: Q,
                errorCode: Z
            }) => {
                J5A({
                    output: B,
                    parsedBody: Q,
                    exceptionCtor: A,
                    errorCode: Z
                })
            }
        }, "withBaseException"),
        me9 = $8((A) => ({
            httpStatusCode: A.statusCode,
            requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
            extendedRequestId: A.headers["x-amz-id-2"],
            cfId: A.headers["x-amz-cf-id"]
        }), "deserializeMetadata"),
        de9 = $8((A) => {
            switch (A) {
                case "standard":
                    return {
                        retryMode: "standard", connectionTimeout: 3100
                    };
                case "in-region":
                    return {
                        retryMode: "standard", connectionTimeout: 1100
                    };
                case "cross-region":
                    return {
                        retryMode: "standard", connectionTimeout: 3100
                    };
                case "mobile":
                    return {
                        retryMode: "standard", connectionTimeout: 30000
                    };
                default:
                    return {}
            }
        }, "loadConfigsForDefaultMode"),
        F5A = !1,
        ce9 = $8((A) => {
            if (A && !F5A && parseInt(A.substring(1, A.indexOf("."))) < 16) F5A = !0
        }, "emitWarningIfUnsupportedVersion"),
        le9 = $8((A) => {
            let B = [];
            for (let Q in zs1.AlgorithmId) {
                let Z = zs1.AlgorithmId[Q];
                if (A[Z] === void 0) continue;
                B.push({
                    algorithmId: () => Z,
                    checksumConstructor: () => A[Z]
                })
            }
            return {
                addChecksumAlgorithm(Q) {
                    B.push(Q)
                },
                checksumAlgorithms() {
                    return B
                }
            }
        }, "getChecksumConfiguration"),
        pe9 = $8((A) => {
            let B = {};
            return A.checksumAlgorithms().forEach((Q) => {
                B[Q.algorithmId()] = Q.checksumConstructor()
            }), B
        }, "resolveChecksumRuntimeConfig"),
        ie9 = $8((A) => {
            return {
                setRetryStrategy(B) {
                    A.retryStrategy = B
                },
                retryStrategy() {
                    return A.retryStrategy
                }
            }
        }, "getRetryConfiguration"),
        ne9 = $8((A) => {
            let B = {};
            return B.retryStrategy = A.retryStrategy(), B
        }, "resolveRetryRuntimeConfig"),
        X5A = $8((A) => {
            return Object.assign(le9(A), ie9(A))
        }, "getDefaultExtensionConfiguration"),
        ae9 = X5A,
        se9 = $8((A) => {
            return Object.assign(pe9(A), ne9(A))
        }, "resolveDefaultRuntimeConfig"),
        re9 = $8((A) => Array.isArray(A) ? A : [A], "getArrayIfSingleItem"),
        V5A = $8((A) => {
            for (let Q in A)
                if (A.hasOwnProperty(Q) && A[Q]["#text"] !== void 0) A[Q] = A[Q]["#text"];
                else if (typeof A[Q] === "object" && A[Q] !== null) A[Q] = V5A(A[Q]);
            return A
        }, "getValueFromTextNode"),
        oe9 = $8((A) => {
            return A != null
        }, "isSerializableHeaderValue"),
        te9 = class {
            static {
                $8(this, "NoOpLogger")
            }
            trace() {}
            debug() {}
            info() {}
            warn() {}
            error() {}
        };

    function ws1(A, B, Q) {
        let Z, D, G;
        if (typeof B === "undefined" && typeof Q === "undefined") Z = {}, G = A;
        else if (Z = A, typeof B === "function") return D = B, G = Q, B1Q(Z, D, G);
        else G = B;
        for (let F of Object.keys(G)) {
            if (!Array.isArray(G[F])) {
                Z[F] = G[F];
                continue
            }
            K5A(Z, null, G, F)
        }
        return Z
    }
    $8(ws1, "map");
    var ee9 = $8((A) => {
            let B = {};
            for (let [Q, Z] of Object.entries(A || {})) B[Q] = [, Z];
            return B
        }, "convertMap"),
        A1Q = $8((A, B) => {
            let Q = {};
            for (let Z in B) K5A(Q, A, B, Z);
            return Q
        }, "take"),
        B1Q = $8((A, B, Q) => {
            return ws1(A, Object.entries(Q).reduce((Z, [D, G]) => {
                if (Array.isArray(G)) Z[D] = G;
                else if (typeof G === "function") Z[D] = [B, G()];
                else Z[D] = [B, G];
                return Z
            }, {}))
        }, "mapWithFilter"),
        K5A = $8((A, B, Q, Z) => {
            if (B !== null) {
                let F = Q[Z];
                if (typeof F === "function") F = [, F];
                let [I = Q1Q, Y = Z1Q, W = Z] = F;
                if (typeof I === "function" && I(B[W]) || typeof I !== "function" && !!I) A[Z] = Y(B[W]);
                return
            }
            let [D, G] = Q[Z];
            if (typeof G === "function") {
                let F, I = D === void 0 && (F = G()) != null,
                    Y = typeof D === "function" && !!D(void 0) || typeof D !== "function" && !!D;
                if (I) A[Z] = F;
                else if (Y) A[Z] = G()
            } else {
                let F = D === void 0 && G != null,
                    I = typeof D === "function" && !!D(G) || typeof D !== "function" && !!D;
                if (F || I) A[Z] = G
            }
        }, "applyInstruction"),
        Q1Q = $8((A) => A != null, "nonNullish"),
        Z1Q = $8((A) => A, "pass"),
        D1Q = $8((A) => {
            if (A !== A) return "NaN";
            switch (A) {
                case 1 / 0:
                    return "Infinity";
                case -1 / 0:
                    return "-Infinity";
                default:
                    return A
            }
        }, "serializeFloat"),
        G1Q = $8((A) => A.toISOString().replace(".000Z", "Z"), "serializeDateTime"),
        Es1 = $8((A) => {
            if (A == null) return {};
            if (Array.isArray(A)) return A.filter((B) => B != null).map(Es1);
            if (typeof A === "object") {
                let B = {};
                for (let Q of Object.keys(A)) {
                    if (A[Q] == null) continue;
                    B[Q] = Es1(A[Q])
                }
                return B
            }
            return A
        }, "_json");
    _e9(Us1, K6(), $s1.exports)
});