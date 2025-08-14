var C6 = E((he8, Ta1) => {
    var {
        defineProperty: RC1,
        getOwnPropertyDescriptor: Up9,
        getOwnPropertyNames: wp9
    } = Object, $p9 = Object.prototype.hasOwnProperty, w8 = (A, B) => RC1(A, "name", {
        value: B,
        configurable: !0
    }), qp9 = (A, B) => {
        for (var Q in B) RC1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Na1 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of wp9(B))
                if (!$p9.call(A, D) && D !== Q) RC1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Up9(B, D)) || Z.enumerable
                })
        }
        return A
    }, Np9 = (A, B, Q) => (Na1(A, B, "default"), Q && Na1(Q, B, "default")), Lp9 = (A) => Na1(RC1({}, "__esModule", {
        value: !0
    }), A), Ra1 = {};
    qp9(Ra1, {
        Client: () => Mp9,
        Command: () => c9A,
        NoOpLogger: () => mp9,
        SENSITIVE_STRING: () => Op9,
        ServiceException: () => Pp9,
        _json: () => Ma1,
        collectBody: () => qa1.collectBody,
        convertMap: () => dp9,
        createAggregatedClient: () => Tp9,
        decorateServiceException: () => l9A,
        emitWarningIfUnsupportedVersion: () => kp9,
        extendedEncodeURIComponent: () => qa1.extendedEncodeURIComponent,
        getArrayIfSingleItem: () => gp9,
        getDefaultClientConfiguration: () => fp9,
        getDefaultExtensionConfiguration: () => i9A,
        getValueFromTextNode: () => n9A,
        isSerializableHeaderValue: () => up9,
        loadConfigsForDefaultMode: () => yp9,
        map: () => Oa1,
        resolveDefaultRuntimeConfig: () => hp9,
        resolvedPath: () => qa1.resolvedPath,
        serializeDateTime: () => ap9,
        serializeFloat: () => np9,
        take: () => cp9,
        throwDefaultError: () => p9A,
        withBaseException: () => Sp9
    });
    Ta1.exports = Lp9(Ra1);
    var d9A = Jw(),
        Mp9 = class {
            constructor(A) {
                this.config = A, this.middlewareStack = d9A.constructStack()
            }
            static {
                w8(this, "Client")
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
        qa1 = T6(),
        La1 = Zn1(),
        c9A = class {
            constructor() {
                this.middlewareStack = d9A.constructStack()
            }
            static {
                w8(this, "Command")
            }
            static classBuilder() {
                return new Rp9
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
                        [La1.SMITHY_CONTEXT_KEY]: {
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
        Rp9 = class {
            constructor() {
                this._init = () => {}, this._ep = {}, this._middlewareFn = () => [], this._commandName = "", this._clientName = "", this._additionalContext = {}, this._smithyContext = {}, this._inputFilterSensitiveLog = (A) => A, this._outputFilterSensitiveLog = (A) => A, this._serializer = null, this._deserializer = null
            }
            static {
                w8(this, "ClassBuilder")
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
                return B = class extends c9A {
                    constructor(...[Q]) {
                        super();
                        this.serialize = A._serializer, this.deserialize = A._deserializer, this.input = Q ?? {}, A._init(this), this.schema = A._operationSchema
                    }
                    static {
                        w8(this, "CommandRef")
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
        Op9 = "***SensitiveInformation***",
        Tp9 = w8((A, B) => {
            for (let Q of Object.keys(A)) {
                let Z = A[Q],
                    D = w8(async function(F, I, Y) {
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
        Pp9 = class A extends Error {
            static {
                w8(this, "ServiceException")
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
        l9A = w8((A, B = {}) => {
            Object.entries(B).filter(([, Z]) => Z !== void 0).forEach(([Z, D]) => {
                if (A[Z] == null || A[Z] === "") A[Z] = D
            });
            let Q = A.message || A.Message || "UnknownError";
            return A.message = Q, delete A.Message, A
        }, "decorateServiceException"),
        p9A = w8(({
            output: A,
            parsedBody: B,
            exceptionCtor: Q,
            errorCode: Z
        }) => {
            let D = jp9(A),
                G = D.httpStatusCode ? D.httpStatusCode + "" : void 0,
                F = new Q({
                    name: B?.code || B?.Code || Z || G || "UnknownError",
                    $fault: "client",
                    $metadata: D
                });
            throw l9A(F, B)
        }, "throwDefaultError"),
        Sp9 = w8((A) => {
            return ({
                output: B,
                parsedBody: Q,
                errorCode: Z
            }) => {
                p9A({
                    output: B,
                    parsedBody: Q,
                    exceptionCtor: A,
                    errorCode: Z
                })
            }
        }, "withBaseException"),
        jp9 = w8((A) => ({
            httpStatusCode: A.statusCode,
            requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
            extendedRequestId: A.headers["x-amz-id-2"],
            cfId: A.headers["x-amz-cf-id"]
        }), "deserializeMetadata"),
        yp9 = w8((A) => {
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
        m9A = !1,
        kp9 = w8((A) => {
            if (A && !m9A && parseInt(A.substring(1, A.indexOf("."))) < 16) m9A = !0
        }, "emitWarningIfUnsupportedVersion"),
        _p9 = w8((A) => {
            let B = [];
            for (let Q in La1.AlgorithmId) {
                let Z = La1.AlgorithmId[Q];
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
        xp9 = w8((A) => {
            let B = {};
            return A.checksumAlgorithms().forEach((Q) => {
                B[Q.algorithmId()] = Q.checksumConstructor()
            }), B
        }, "resolveChecksumRuntimeConfig"),
        vp9 = w8((A) => {
            return {
                setRetryStrategy(B) {
                    A.retryStrategy = B
                },
                retryStrategy() {
                    return A.retryStrategy
                }
            }
        }, "getRetryConfiguration"),
        bp9 = w8((A) => {
            let B = {};
            return B.retryStrategy = A.retryStrategy(), B
        }, "resolveRetryRuntimeConfig"),
        i9A = w8((A) => {
            return Object.assign(_p9(A), vp9(A))
        }, "getDefaultExtensionConfiguration"),
        fp9 = i9A,
        hp9 = w8((A) => {
            return Object.assign(xp9(A), bp9(A))
        }, "resolveDefaultRuntimeConfig"),
        gp9 = w8((A) => Array.isArray(A) ? A : [A], "getArrayIfSingleItem"),
        n9A = w8((A) => {
            for (let Q in A)
                if (A.hasOwnProperty(Q) && A[Q]["#text"] !== void 0) A[Q] = A[Q]["#text"];
                else if (typeof A[Q] === "object" && A[Q] !== null) A[Q] = n9A(A[Q]);
            return A
        }, "getValueFromTextNode"),
        up9 = w8((A) => {
            return A != null
        }, "isSerializableHeaderValue"),
        mp9 = class {
            static {
                w8(this, "NoOpLogger")
            }
            trace() {}
            debug() {}
            info() {}
            warn() {}
            error() {}
        };

    function Oa1(A, B, Q) {
        let Z, D, G;
        if (typeof B === "undefined" && typeof Q === "undefined") Z = {}, G = A;
        else if (Z = A, typeof B === "function") return D = B, G = Q, lp9(Z, D, G);
        else G = B;
        for (let F of Object.keys(G)) {
            if (!Array.isArray(G[F])) {
                Z[F] = G[F];
                continue
            }
            a9A(Z, null, G, F)
        }
        return Z
    }
    w8(Oa1, "map");
    var dp9 = w8((A) => {
            let B = {};
            for (let [Q, Z] of Object.entries(A || {})) B[Q] = [, Z];
            return B
        }, "convertMap"),
        cp9 = w8((A, B) => {
            let Q = {};
            for (let Z in B) a9A(Q, A, B, Z);
            return Q
        }, "take"),
        lp9 = w8((A, B, Q) => {
            return Oa1(A, Object.entries(Q).reduce((Z, [D, G]) => {
                if (Array.isArray(G)) Z[D] = G;
                else if (typeof G === "function") Z[D] = [B, G()];
                else Z[D] = [B, G];
                return Z
            }, {}))
        }, "mapWithFilter"),
        a9A = w8((A, B, Q, Z) => {
            if (B !== null) {
                let F = Q[Z];
                if (typeof F === "function") F = [, F];
                let [I = pp9, Y = ip9, W = Z] = F;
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
        pp9 = w8((A) => A != null, "nonNullish"),
        ip9 = w8((A) => A, "pass"),
        np9 = w8((A) => {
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
        ap9 = w8((A) => A.toISOString().replace(".000Z", "Z"), "serializeDateTime"),
        Ma1 = w8((A) => {
            if (A == null) return {};
            if (Array.isArray(A)) return A.filter((B) => B != null).map(Ma1);
            if (typeof A === "object") {
                let B = {};
                for (let Q of Object.keys(A)) {
                    if (A[Q] == null) continue;
                    B[Q] = Ma1(A[Q])
                }
                return B
            }
            return A
        }, "_json");
    Np9(Ra1, K6(), Ta1.exports)
});