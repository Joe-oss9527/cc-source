var M8 = E(($$5, RZ0) => {
    var {
        defineProperty: YM1,
        getOwnPropertyDescriptor: Nx4,
        getOwnPropertyNames: Lx4
    } = Object, Mx4 = Object.prototype.hasOwnProperty, L8 = (A, B) => YM1(A, "name", {
        value: B,
        configurable: !0
    }), Rx4 = (A, B) => {
        for (var Q in B) YM1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, $Z0 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Lx4(B))
                if (!Mx4.call(A, D) && D !== Q) YM1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Nx4(B, D)) || Z.enumerable
                })
        }
        return A
    }, Ox4 = (A, B, Q) => ($Z0(A, B, "default"), Q && $Z0(Q, B, "default")), Tx4 = (A) => $Z0(YM1({}, "__esModule", {
        value: !0
    }), A), LZ0 = {};
    Rx4(LZ0, {
        Client: () => Px4,
        Command: () => kV2,
        NoOpLogger: () => px4,
        SENSITIVE_STRING: () => jx4,
        ServiceException: () => kx4,
        _json: () => NZ0,
        collectBody: () => wZ0.collectBody,
        convertMap: () => ix4,
        createAggregatedClient: () => yx4,
        decorateServiceException: () => _V2,
        emitWarningIfUnsupportedVersion: () => bx4,
        extendedEncodeURIComponent: () => wZ0.extendedEncodeURIComponent,
        getArrayIfSingleItem: () => cx4,
        getDefaultClientConfiguration: () => mx4,
        getDefaultExtensionConfiguration: () => vV2,
        getValueFromTextNode: () => bV2,
        isSerializableHeaderValue: () => lx4,
        loadConfigsForDefaultMode: () => vx4,
        map: () => MZ0,
        resolveDefaultRuntimeConfig: () => dx4,
        resolvedPath: () => wZ0.resolvedPath,
        serializeDateTime: () => tx4,
        serializeFloat: () => ox4,
        take: () => nx4,
        throwDefaultError: () => xV2,
        withBaseException: () => _x4
    });
    RZ0.exports = Tx4(LZ0);
    var yV2 = Jw(),
        Px4 = class {
            constructor(A) {
                this.config = A, this.middlewareStack = yV2.constructStack()
            }
            static {
                L8(this, "Client")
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
        wZ0 = T6(),
        qZ0 = UZ0(),
        kV2 = class {
            constructor() {
                this.middlewareStack = yV2.constructStack()
            }
            static {
                L8(this, "Command")
            }
            static classBuilder() {
                return new Sx4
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
                        [qZ0.SMITHY_CONTEXT_KEY]: {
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
        Sx4 = class {
            constructor() {
                this._init = () => {}, this._ep = {}, this._middlewareFn = () => [], this._commandName = "", this._clientName = "", this._additionalContext = {}, this._smithyContext = {}, this._inputFilterSensitiveLog = (A) => A, this._outputFilterSensitiveLog = (A) => A, this._serializer = null, this._deserializer = null
            }
            static {
                L8(this, "ClassBuilder")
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
                return B = class extends kV2 {
                    constructor(...[Q]) {
                        super();
                        this.serialize = A._serializer, this.deserialize = A._deserializer, this.input = Q ?? {}, A._init(this), this.schema = A._operationSchema
                    }
                    static {
                        L8(this, "CommandRef")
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
        jx4 = "***SensitiveInformation***",
        yx4 = L8((A, B) => {
            for (let Q of Object.keys(A)) {
                let Z = A[Q],
                    D = L8(async function(F, I, Y) {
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
        kx4 = class A extends Error {
            static {
                L8(this, "ServiceException")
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
        _V2 = L8((A, B = {}) => {
            Object.entries(B).filter(([, Z]) => Z !== void 0).forEach(([Z, D]) => {
                if (A[Z] == null || A[Z] === "") A[Z] = D
            });
            let Q = A.message || A.Message || "UnknownError";
            return A.message = Q, delete A.Message, A
        }, "decorateServiceException"),
        xV2 = L8(({
            output: A,
            parsedBody: B,
            exceptionCtor: Q,
            errorCode: Z
        }) => {
            let D = xx4(A),
                G = D.httpStatusCode ? D.httpStatusCode + "" : void 0,
                F = new Q({
                    name: B?.code || B?.Code || Z || G || "UnknownError",
                    $fault: "client",
                    $metadata: D
                });
            throw _V2(F, B)
        }, "throwDefaultError"),
        _x4 = L8((A) => {
            return ({
                output: B,
                parsedBody: Q,
                errorCode: Z
            }) => {
                xV2({
                    output: B,
                    parsedBody: Q,
                    exceptionCtor: A,
                    errorCode: Z
                })
            }
        }, "withBaseException"),
        xx4 = L8((A) => ({
            httpStatusCode: A.statusCode,
            requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
            extendedRequestId: A.headers["x-amz-id-2"],
            cfId: A.headers["x-amz-cf-id"]
        }), "deserializeMetadata"),
        vx4 = L8((A) => {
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
        jV2 = !1,
        bx4 = L8((A) => {
            if (A && !jV2 && parseInt(A.substring(1, A.indexOf("."))) < 16) jV2 = !0
        }, "emitWarningIfUnsupportedVersion"),
        fx4 = L8((A) => {
            let B = [];
            for (let Q in qZ0.AlgorithmId) {
                let Z = qZ0.AlgorithmId[Q];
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
        hx4 = L8((A) => {
            let B = {};
            return A.checksumAlgorithms().forEach((Q) => {
                B[Q.algorithmId()] = Q.checksumConstructor()
            }), B
        }, "resolveChecksumRuntimeConfig"),
        gx4 = L8((A) => {
            return {
                setRetryStrategy(B) {
                    A.retryStrategy = B
                },
                retryStrategy() {
                    return A.retryStrategy
                }
            }
        }, "getRetryConfiguration"),
        ux4 = L8((A) => {
            let B = {};
            return B.retryStrategy = A.retryStrategy(), B
        }, "resolveRetryRuntimeConfig"),
        vV2 = L8((A) => {
            return Object.assign(fx4(A), gx4(A))
        }, "getDefaultExtensionConfiguration"),
        mx4 = vV2,
        dx4 = L8((A) => {
            return Object.assign(hx4(A), ux4(A))
        }, "resolveDefaultRuntimeConfig"),
        cx4 = L8((A) => Array.isArray(A) ? A : [A], "getArrayIfSingleItem"),
        bV2 = L8((A) => {
            for (let Q in A)
                if (A.hasOwnProperty(Q) && A[Q]["#text"] !== void 0) A[Q] = A[Q]["#text"];
                else if (typeof A[Q] === "object" && A[Q] !== null) A[Q] = bV2(A[Q]);
            return A
        }, "getValueFromTextNode"),
        lx4 = L8((A) => {
            return A != null
        }, "isSerializableHeaderValue"),
        px4 = class {
            static {
                L8(this, "NoOpLogger")
            }
            trace() {}
            debug() {}
            info() {}
            warn() {}
            error() {}
        };

    function MZ0(A, B, Q) {
        let Z, D, G;
        if (typeof B === "undefined" && typeof Q === "undefined") Z = {}, G = A;
        else if (Z = A, typeof B === "function") return D = B, G = Q, ax4(Z, D, G);
        else G = B;
        for (let F of Object.keys(G)) {
            if (!Array.isArray(G[F])) {
                Z[F] = G[F];
                continue
            }
            fV2(Z, null, G, F)
        }
        return Z
    }
    L8(MZ0, "map");
    var ix4 = L8((A) => {
            let B = {};
            for (let [Q, Z] of Object.entries(A || {})) B[Q] = [, Z];
            return B
        }, "convertMap"),
        nx4 = L8((A, B) => {
            let Q = {};
            for (let Z in B) fV2(Q, A, B, Z);
            return Q
        }, "take"),
        ax4 = L8((A, B, Q) => {
            return MZ0(A, Object.entries(Q).reduce((Z, [D, G]) => {
                if (Array.isArray(G)) Z[D] = G;
                else if (typeof G === "function") Z[D] = [B, G()];
                else Z[D] = [B, G];
                return Z
            }, {}))
        }, "mapWithFilter"),
        fV2 = L8((A, B, Q, Z) => {
            if (B !== null) {
                let F = Q[Z];
                if (typeof F === "function") F = [, F];
                let [I = sx4, Y = rx4, W = Z] = F;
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
        sx4 = L8((A) => A != null, "nonNullish"),
        rx4 = L8((A) => A, "pass"),
        ox4 = L8((A) => {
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
        tx4 = L8((A) => A.toISOString().replace(".000Z", "Z"), "serializeDateTime"),
        NZ0 = L8((A) => {
            if (A == null) return {};
            if (Array.isArray(A)) return A.filter((B) => B != null).map(NZ0);
            if (typeof A === "object") {
                let B = {};
                for (let Q of Object.keys(A)) {
                    if (A[Q] == null) continue;
                    B[Q] = NZ0(A[Q])
                }
                return B
            }
            return A
        }, "_json");
    Ox4(LZ0, K6(), RZ0.exports)
});