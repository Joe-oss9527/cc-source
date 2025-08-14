var E6 = E((GU5, R30) => {
    var {
        defineProperty: NL1,
        getOwnPropertyDescriptor: iN4,
        getOwnPropertyNames: nN4
    } = Object, aN4 = Object.prototype.hasOwnProperty, N8 = (A, B) => NL1(A, "name", {
        value: B,
        configurable: !0
    }), sN4 = (A, B) => {
        for (var Q in B) NL1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, $30 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of nN4(B))
                if (!aN4.call(A, D) && D !== Q) NL1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = iN4(B, D)) || Z.enumerable
                })
        }
        return A
    }, rN4 = (A, B, Q) => ($30(A, B, "default"), Q && $30(Q, B, "default")), oN4 = (A) => $30(NL1({}, "__esModule", {
        value: !0
    }), A), L30 = {};
    sN4(L30, {
        Client: () => tN4,
        Command: () => WD2,
        NoOpLogger: () => HL4,
        SENSITIVE_STRING: () => AL4,
        ServiceException: () => QL4,
        _json: () => N30,
        collectBody: () => w30.collectBody,
        convertMap: () => zL4,
        createAggregatedClient: () => BL4,
        decorateServiceException: () => JD2,
        emitWarningIfUnsupportedVersion: () => FL4,
        extendedEncodeURIComponent: () => w30.extendedEncodeURIComponent,
        getArrayIfSingleItem: () => KL4,
        getDefaultClientConfiguration: () => XL4,
        getDefaultExtensionConfiguration: () => VD2,
        getValueFromTextNode: () => KD2,
        isSerializableHeaderValue: () => CL4,
        loadConfigsForDefaultMode: () => GL4,
        map: () => M30,
        resolveDefaultRuntimeConfig: () => VL4,
        resolvedPath: () => w30.resolvedPath,
        serializeDateTime: () => NL4,
        serializeFloat: () => qL4,
        take: () => EL4,
        throwDefaultError: () => XD2,
        withBaseException: () => ZL4
    });
    R30.exports = oN4(L30);
    var YD2 = Jw(),
        tN4 = class {
            constructor(A) {
                this.config = A, this.middlewareStack = YD2.constructStack()
            }
            static {
                N8(this, "Client")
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
        w30 = T6(),
        q30 = t50(),
        WD2 = class {
            constructor() {
                this.middlewareStack = YD2.constructStack()
            }
            static {
                N8(this, "Command")
            }
            static classBuilder() {
                return new eN4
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
                        [q30.SMITHY_CONTEXT_KEY]: {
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
        eN4 = class {
            constructor() {
                this._init = () => {}, this._ep = {}, this._middlewareFn = () => [], this._commandName = "", this._clientName = "", this._additionalContext = {}, this._smithyContext = {}, this._inputFilterSensitiveLog = (A) => A, this._outputFilterSensitiveLog = (A) => A, this._serializer = null, this._deserializer = null
            }
            static {
                N8(this, "ClassBuilder")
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
                return B = class extends WD2 {
                    constructor(...[Q]) {
                        super();
                        this.serialize = A._serializer, this.deserialize = A._deserializer, this.input = Q ?? {}, A._init(this), this.schema = A._operationSchema
                    }
                    static {
                        N8(this, "CommandRef")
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
        AL4 = "***SensitiveInformation***",
        BL4 = N8((A, B) => {
            for (let Q of Object.keys(A)) {
                let Z = A[Q],
                    D = N8(async function(F, I, Y) {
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
        QL4 = class A extends Error {
            static {
                N8(this, "ServiceException")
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
        JD2 = N8((A, B = {}) => {
            Object.entries(B).filter(([, Z]) => Z !== void 0).forEach(([Z, D]) => {
                if (A[Z] == null || A[Z] === "") A[Z] = D
            });
            let Q = A.message || A.Message || "UnknownError";
            return A.message = Q, delete A.Message, A
        }, "decorateServiceException"),
        XD2 = N8(({
            output: A,
            parsedBody: B,
            exceptionCtor: Q,
            errorCode: Z
        }) => {
            let D = DL4(A),
                G = D.httpStatusCode ? D.httpStatusCode + "" : void 0,
                F = new Q({
                    name: B?.code || B?.Code || Z || G || "UnknownError",
                    $fault: "client",
                    $metadata: D
                });
            throw JD2(F, B)
        }, "throwDefaultError"),
        ZL4 = N8((A) => {
            return ({
                output: B,
                parsedBody: Q,
                errorCode: Z
            }) => {
                XD2({
                    output: B,
                    parsedBody: Q,
                    exceptionCtor: A,
                    errorCode: Z
                })
            }
        }, "withBaseException"),
        DL4 = N8((A) => ({
            httpStatusCode: A.statusCode,
            requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
            extendedRequestId: A.headers["x-amz-id-2"],
            cfId: A.headers["x-amz-cf-id"]
        }), "deserializeMetadata"),
        GL4 = N8((A) => {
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
        ID2 = !1,
        FL4 = N8((A) => {
            if (A && !ID2 && parseInt(A.substring(1, A.indexOf("."))) < 16) ID2 = !0
        }, "emitWarningIfUnsupportedVersion"),
        IL4 = N8((A) => {
            let B = [];
            for (let Q in q30.AlgorithmId) {
                let Z = q30.AlgorithmId[Q];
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
        YL4 = N8((A) => {
            let B = {};
            return A.checksumAlgorithms().forEach((Q) => {
                B[Q.algorithmId()] = Q.checksumConstructor()
            }), B
        }, "resolveChecksumRuntimeConfig"),
        WL4 = N8((A) => {
            return {
                setRetryStrategy(B) {
                    A.retryStrategy = B
                },
                retryStrategy() {
                    return A.retryStrategy
                }
            }
        }, "getRetryConfiguration"),
        JL4 = N8((A) => {
            let B = {};
            return B.retryStrategy = A.retryStrategy(), B
        }, "resolveRetryRuntimeConfig"),
        VD2 = N8((A) => {
            return Object.assign(IL4(A), WL4(A))
        }, "getDefaultExtensionConfiguration"),
        XL4 = VD2,
        VL4 = N8((A) => {
            return Object.assign(YL4(A), JL4(A))
        }, "resolveDefaultRuntimeConfig"),
        KL4 = N8((A) => Array.isArray(A) ? A : [A], "getArrayIfSingleItem"),
        KD2 = N8((A) => {
            for (let Q in A)
                if (A.hasOwnProperty(Q) && A[Q]["#text"] !== void 0) A[Q] = A[Q]["#text"];
                else if (typeof A[Q] === "object" && A[Q] !== null) A[Q] = KD2(A[Q]);
            return A
        }, "getValueFromTextNode"),
        CL4 = N8((A) => {
            return A != null
        }, "isSerializableHeaderValue"),
        HL4 = class {
            static {
                N8(this, "NoOpLogger")
            }
            trace() {}
            debug() {}
            info() {}
            warn() {}
            error() {}
        };

    function M30(A, B, Q) {
        let Z, D, G;
        if (typeof B === "undefined" && typeof Q === "undefined") Z = {}, G = A;
        else if (Z = A, typeof B === "function") return D = B, G = Q, UL4(Z, D, G);
        else G = B;
        for (let F of Object.keys(G)) {
            if (!Array.isArray(G[F])) {
                Z[F] = G[F];
                continue
            }
            CD2(Z, null, G, F)
        }
        return Z
    }
    N8(M30, "map");
    var zL4 = N8((A) => {
            let B = {};
            for (let [Q, Z] of Object.entries(A || {})) B[Q] = [, Z];
            return B
        }, "convertMap"),
        EL4 = N8((A, B) => {
            let Q = {};
            for (let Z in B) CD2(Q, A, B, Z);
            return Q
        }, "take"),
        UL4 = N8((A, B, Q) => {
            return M30(A, Object.entries(Q).reduce((Z, [D, G]) => {
                if (Array.isArray(G)) Z[D] = G;
                else if (typeof G === "function") Z[D] = [B, G()];
                else Z[D] = [B, G];
                return Z
            }, {}))
        }, "mapWithFilter"),
        CD2 = N8((A, B, Q, Z) => {
            if (B !== null) {
                let F = Q[Z];
                if (typeof F === "function") F = [, F];
                let [I = wL4, Y = $L4, W = Z] = F;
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
        wL4 = N8((A) => A != null, "nonNullish"),
        $L4 = N8((A) => A, "pass"),
        qL4 = N8((A) => {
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
        NL4 = N8((A) => A.toISOString().replace(".000Z", "Z"), "serializeDateTime"),
        N30 = N8((A) => {
            if (A == null) return {};
            if (Array.isArray(A)) return A.filter((B) => B != null).map(N30);
            if (typeof A === "object") {
                let B = {};
                for (let Q of Object.keys(A)) {
                    if (A[Q] == null) continue;
                    B[Q] = N30(A[Q])
                }
                return B
            }
            return A
        }, "_json");
    rN4(L30, K6(), R30.exports)
});