var bz1 = E((sB5, VHA) => {
    var {
        defineProperty: vz1,
        getOwnPropertyDescriptor: VXQ,
        getOwnPropertyNames: KXQ
    } = Object, CXQ = Object.prototype.hasOwnProperty, y2 = (A, B) => vz1(A, "name", {
        value: B,
        configurable: !0
    }), HXQ = (A, B) => {
        for (var Q in B) vz1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, zXQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of KXQ(B))
                if (!CXQ.call(A, D) && D !== Q) vz1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = VXQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, EXQ = (A) => zXQ(vz1({}, "__esModule", {
        value: !0
    }), A), rCA = {};
    HXQ(rCA, {
        Client: () => UXQ,
        Command: () => tCA,
        LazyJsonString: () => xh,
        NoOpLogger: () => CVQ,
        SENSITIVE_STRING: () => $XQ,
        ServiceException: () => BVQ,
        _json: () => yt1,
        collectBody: () => Rt1.collectBody,
        convertMap: () => HVQ,
        createAggregatedClient: () => qXQ,
        dateToUtcString: () => DHA,
        decorateServiceException: () => GHA,
        emitWarningIfUnsupportedVersion: () => GVQ,
        expectBoolean: () => LXQ,
        expectByte: () => jt1,
        expectFloat32: () => _z1,
        expectInt: () => RXQ,
        expectInt32: () => Pt1,
        expectLong: () => ZQ1,
        expectNonNull: () => TXQ,
        expectNumber: () => QQ1,
        expectObject: () => eCA,
        expectShort: () => St1,
        expectString: () => PXQ,
        expectUnion: () => SXQ,
        extendedEncodeURIComponent: () => Rt1.extendedEncodeURIComponent,
        getArrayIfSingleItem: () => VVQ,
        getDefaultClientConfiguration: () => JVQ,
        getDefaultExtensionConfiguration: () => IHA,
        getValueFromTextNode: () => YHA,
        handleFloat: () => kXQ,
        isSerializableHeaderValue: () => KVQ,
        limitedParseDouble: () => xt1,
        limitedParseFloat: () => _XQ,
        limitedParseFloat32: () => xXQ,
        loadConfigsForDefaultMode: () => DVQ,
        logger: () => DQ1,
        map: () => bt1,
        parseBoolean: () => NXQ,
        parseEpochTimestamp: () => iXQ,
        parseRfc3339DateTime: () => gXQ,
        parseRfc3339DateTimeWithOffset: () => mXQ,
        parseRfc7231DateTime: () => pXQ,
        quoteHeader: () => JHA,
        resolveDefaultRuntimeConfig: () => XVQ,
        resolvedPath: () => Rt1.resolvedPath,
        serializeDateTime: () => qVQ,
        serializeFloat: () => $VQ,
        splitEvery: () => XHA,
        splitHeader: () => NVQ,
        strictParseByte: () => ZHA,
        strictParseDouble: () => _t1,
        strictParseFloat: () => jXQ,
        strictParseFloat32: () => AHA,
        strictParseInt: () => vXQ,
        strictParseInt32: () => bXQ,
        strictParseLong: () => QHA,
        strictParseShort: () => Pi,
        take: () => zVQ,
        throwDefaultError: () => FHA,
        withBaseException: () => QVQ
    });
    VHA.exports = EXQ(rCA);
    var oCA = Jw(),
        UXQ = class {
            constructor(A) {
                this.config = A, this.middlewareStack = oCA.constructStack()
            }
            static {
                y2(this, "Client")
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
        Rt1 = T6(),
        Tt1 = Xt1(),
        tCA = class {
            constructor() {
                this.middlewareStack = oCA.constructStack()
            }
            static {
                y2(this, "Command")
            }
            static classBuilder() {
                return new wXQ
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
                        [Tt1.SMITHY_CONTEXT_KEY]: {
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
        wXQ = class {
            constructor() {
                this._init = () => {}, this._ep = {}, this._middlewareFn = () => [], this._commandName = "", this._clientName = "", this._additionalContext = {}, this._smithyContext = {}, this._inputFilterSensitiveLog = (A) => A, this._outputFilterSensitiveLog = (A) => A, this._serializer = null, this._deserializer = null
            }
            static {
                y2(this, "ClassBuilder")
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
            build() {
                let A = this,
                    B;
                return B = class extends tCA {
                    constructor(...[Q]) {
                        super();
                        this.serialize = A._serializer, this.deserialize = A._deserializer, this.input = Q ?? {}, A._init(this)
                    }
                    static {
                        y2(this, "CommandRef")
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
        $XQ = "***SensitiveInformation***",
        qXQ = y2((A, B) => {
            for (let Q of Object.keys(A)) {
                let Z = A[Q],
                    D = y2(async function(F, I, Y) {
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
        NXQ = y2((A) => {
            switch (A) {
                case "true":
                    return !0;
                case "false":
                    return !1;
                default:
                    throw new Error(`Unable to parse boolean value "${A}"`)
            }
        }, "parseBoolean"),
        LXQ = y2((A) => {
            if (A === null || A === void 0) return;
            if (typeof A === "number") {
                if (A === 0 || A === 1) DQ1.warn(xz1(`Expected boolean, got ${typeof A}: ${A}`));
                if (A === 0) return !1;
                if (A === 1) return !0
            }
            if (typeof A === "string") {
                let B = A.toLowerCase();
                if (B === "false" || B === "true") DQ1.warn(xz1(`Expected boolean, got ${typeof A}: ${A}`));
                if (B === "false") return !1;
                if (B === "true") return !0
            }
            if (typeof A === "boolean") return A;
            throw new TypeError(`Expected boolean, got ${typeof A}: ${A}`)
        }, "expectBoolean"),
        QQ1 = y2((A) => {
            if (A === null || A === void 0) return;
            if (typeof A === "string") {
                let B = parseFloat(A);
                if (!Number.isNaN(B)) {
                    if (String(B) !== String(A)) DQ1.warn(xz1(`Expected number but observed string: ${A}`));
                    return B
                }
            }
            if (typeof A === "number") return A;
            throw new TypeError(`Expected number, got ${typeof A}: ${A}`)
        }, "expectNumber"),
        MXQ = Math.ceil(340282346638528860000000000000000000000),
        _z1 = y2((A) => {
            let B = QQ1(A);
            if (B !== void 0 && !Number.isNaN(B) && B !== 1 / 0 && B !== -1 / 0) {
                if (Math.abs(B) > MXQ) throw new TypeError(`Expected 32-bit float, got ${A}`)
            }
            return B
        }, "expectFloat32"),
        ZQ1 = y2((A) => {
            if (A === null || A === void 0) return;
            if (Number.isInteger(A) && !Number.isNaN(A)) return A;
            throw new TypeError(`Expected integer, got ${typeof A}: ${A}`)
        }, "expectLong"),
        RXQ = ZQ1,
        Pt1 = y2((A) => kt1(A, 32), "expectInt32"),
        St1 = y2((A) => kt1(A, 16), "expectShort"),
        jt1 = y2((A) => kt1(A, 8), "expectByte"),
        kt1 = y2((A, B) => {
            let Q = ZQ1(A);
            if (Q !== void 0 && OXQ(Q, B) !== Q) throw new TypeError(`Expected ${B}-bit integer, got ${A}`);
            return Q
        }, "expectSizedInt"),
        OXQ = y2((A, B) => {
            switch (B) {
                case 32:
                    return Int32Array.of(A)[0];
                case 16:
                    return Int16Array.of(A)[0];
                case 8:
                    return Int8Array.of(A)[0]
            }
        }, "castInt"),
        TXQ = y2((A, B) => {
            if (A === null || A === void 0) {
                if (B) throw new TypeError(`Expected a non-null value for ${B}`);
                throw new TypeError("Expected a non-null value")
            }
            return A
        }, "expectNonNull"),
        eCA = y2((A) => {
            if (A === null || A === void 0) return;
            if (typeof A === "object" && !Array.isArray(A)) return A;
            let B = Array.isArray(A) ? "array" : typeof A;
            throw new TypeError(`Expected object, got ${B}: ${A}`)
        }, "expectObject"),
        PXQ = y2((A) => {
            if (A === null || A === void 0) return;
            if (typeof A === "string") return A;
            if (["boolean", "number", "bigint"].includes(typeof A)) return DQ1.warn(xz1(`Expected string, got ${typeof A}: ${A}`)), String(A);
            throw new TypeError(`Expected string, got ${typeof A}: ${A}`)
        }, "expectString"),
        SXQ = y2((A) => {
            if (A === null || A === void 0) return;
            let B = eCA(A),
                Q = Object.entries(B).filter(([, Z]) => Z != null).map(([Z]) => Z);
            if (Q.length === 0) throw new TypeError("Unions must have exactly one non-null member. None were found.");
            if (Q.length > 1) throw new TypeError(`Unions must have exactly one non-null member. Keys ${Q} were not null.`);
            return B
        }, "expectUnion"),
        _t1 = y2((A) => {
            if (typeof A == "string") return QQ1(ji(A));
            return QQ1(A)
        }, "strictParseDouble"),
        jXQ = _t1,
        AHA = y2((A) => {
            if (typeof A == "string") return _z1(ji(A));
            return _z1(A)
        }, "strictParseFloat32"),
        yXQ = /(-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?)|(-?Infinity)|(NaN)/g,
        ji = y2((A) => {
            let B = A.match(yXQ);
            if (B === null || B[0].length !== A.length) throw new TypeError("Expected real number, got implicit NaN");
            return parseFloat(A)
        }, "parseNumber"),
        xt1 = y2((A) => {
            if (typeof A == "string") return BHA(A);
            return QQ1(A)
        }, "limitedParseDouble"),
        kXQ = xt1,
        _XQ = xt1,
        xXQ = y2((A) => {
            if (typeof A == "string") return BHA(A);
            return _z1(A)
        }, "limitedParseFloat32"),
        BHA = y2((A) => {
            switch (A) {
                case "NaN":
                    return NaN;
                case "Infinity":
                    return 1 / 0;
                case "-Infinity":
                    return -1 / 0;
                default:
                    throw new Error(`Unable to parse float value: ${A}`)
            }
        }, "parseFloatString"),
        QHA = y2((A) => {
            if (typeof A === "string") return ZQ1(ji(A));
            return ZQ1(A)
        }, "strictParseLong"),
        vXQ = QHA,
        bXQ = y2((A) => {
            if (typeof A === "string") return Pt1(ji(A));
            return Pt1(A)
        }, "strictParseInt32"),
        Pi = y2((A) => {
            if (typeof A === "string") return St1(ji(A));
            return St1(A)
        }, "strictParseShort"),
        ZHA = y2((A) => {
            if (typeof A === "string") return jt1(ji(A));
            return jt1(A)
        }, "strictParseByte"),
        xz1 = y2((A) => {
            return String(new TypeError(A).stack || A).split(`
`).slice(0, 5).filter((B) => !B.includes("stackTraceWarning")).join(`
`)
        }, "stackTraceWarning"),
        DQ1 = {
            warn: console.warn
        },
        fXQ = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
        vt1 = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    function DHA(A) {
        let B = A.getUTCFullYear(),
            Q = A.getUTCMonth(),
            Z = A.getUTCDay(),
            D = A.getUTCDate(),
            G = A.getUTCHours(),
            F = A.getUTCMinutes(),
            I = A.getUTCSeconds(),
            Y = D < 10 ? `0${D}` : `${D}`,
            W = G < 10 ? `0${G}` : `${G}`,
            J = F < 10 ? `0${F}` : `${F}`,
            X = I < 10 ? `0${I}` : `${I}`;
        return `${fXQ[Z]}, ${Y} ${vt1[Q]} ${B} ${W}:${J}:${X} GMT`
    }
    y2(DHA, "dateToUtcString");
    var hXQ = new RegExp(/^(\d{4})-(\d{2})-(\d{2})[tT](\d{2}):(\d{2}):(\d{2})(?:\.(\d+))?[zZ]$/),
        gXQ = y2((A) => {
            if (A === null || A === void 0) return;
            if (typeof A !== "string") throw new TypeError("RFC-3339 date-times must be expressed as strings");
            let B = hXQ.exec(A);
            if (!B) throw new TypeError("Invalid RFC-3339 date-time value");
            let [Q, Z, D, G, F, I, Y, W] = B, J = Pi(Si(Z)), X = kN(D, "month", 1, 12), V = kN(G, "day", 1, 31);
            return BQ1(J, X, V, {
                hours: F,
                minutes: I,
                seconds: Y,
                fractionalMilliseconds: W
            })
        }, "parseRfc3339DateTime"),
        uXQ = new RegExp(/^(\d{4})-(\d{2})-(\d{2})[tT](\d{2}):(\d{2}):(\d{2})(?:\.(\d+))?(([-+]\d{2}\:\d{2})|[zZ])$/),
        mXQ = y2((A) => {
            if (A === null || A === void 0) return;
            if (typeof A !== "string") throw new TypeError("RFC-3339 date-times must be expressed as strings");
            let B = uXQ.exec(A);
            if (!B) throw new TypeError("Invalid RFC-3339 date-time value");
            let [Q, Z, D, G, F, I, Y, W, J] = B, X = Pi(Si(Z)), V = kN(D, "month", 1, 12), K = kN(G, "day", 1, 31), C = BQ1(X, V, K, {
                hours: F,
                minutes: I,
                seconds: Y,
                fractionalMilliseconds: W
            });
            if (J.toUpperCase() != "Z") C.setTime(C.getTime() - AVQ(J));
            return C
        }, "parseRfc3339DateTimeWithOffset"),
        dXQ = new RegExp(/^(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun), (\d{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{4}) (\d{1,2}):(\d{2}):(\d{2})(?:\.(\d+))? GMT$/),
        cXQ = new RegExp(/^(?:Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), (\d{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-(\d{2}) (\d{1,2}):(\d{2}):(\d{2})(?:\.(\d+))? GMT$/),
        lXQ = new RegExp(/^(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ( [1-9]|\d{2}) (\d{1,2}):(\d{2}):(\d{2})(?:\.(\d+))? (\d{4})$/),
        pXQ = y2((A) => {
            if (A === null || A === void 0) return;
            if (typeof A !== "string") throw new TypeError("RFC-7231 date-times must be expressed as strings");
            let B = dXQ.exec(A);
            if (B) {
                let [Q, Z, D, G, F, I, Y, W] = B;
                return BQ1(Pi(Si(G)), Ot1(D), kN(Z, "day", 1, 31), {
                    hours: F,
                    minutes: I,
                    seconds: Y,
                    fractionalMilliseconds: W
                })
            }
            if (B = cXQ.exec(A), B) {
                let [Q, Z, D, G, F, I, Y, W] = B;
                return sXQ(BQ1(nXQ(G), Ot1(D), kN(Z, "day", 1, 31), {
                    hours: F,
                    minutes: I,
                    seconds: Y,
                    fractionalMilliseconds: W
                }))
            }
            if (B = lXQ.exec(A), B) {
                let [Q, Z, D, G, F, I, Y, W] = B;
                return BQ1(Pi(Si(W)), Ot1(Z), kN(D.trimLeft(), "day", 1, 31), {
                    hours: G,
                    minutes: F,
                    seconds: I,
                    fractionalMilliseconds: Y
                })
            }
            throw new TypeError("Invalid RFC-7231 date-time value")
        }, "parseRfc7231DateTime"),
        iXQ = y2((A) => {
            if (A === null || A === void 0) return;
            let B;
            if (typeof A === "number") B = A;
            else if (typeof A === "string") B = _t1(A);
            else if (typeof A === "object" && A.tag === 1) B = A.value;
            else throw new TypeError("Epoch timestamps must be expressed as floating point numbers or their string representation");
            if (Number.isNaN(B) || B === 1 / 0 || B === -1 / 0) throw new TypeError("Epoch timestamps must be valid, non-Infinite, non-NaN numerics");
            return new Date(Math.round(B * 1000))
        }, "parseEpochTimestamp"),
        BQ1 = y2((A, B, Q, Z) => {
            let D = B - 1;
            return oXQ(A, D, Q), new Date(Date.UTC(A, D, Q, kN(Z.hours, "hour", 0, 23), kN(Z.minutes, "minute", 0, 59), kN(Z.seconds, "seconds", 0, 60), eXQ(Z.fractionalMilliseconds)))
        }, "buildDate"),
        nXQ = y2((A) => {
            let B = new Date().getUTCFullYear(),
                Q = Math.floor(B / 100) * 100 + Pi(Si(A));
            if (Q < B) return Q + 100;
            return Q
        }, "parseTwoDigitYear"),
        aXQ = 1576800000000,
        sXQ = y2((A) => {
            if (A.getTime() - new Date().getTime() > aXQ) return new Date(Date.UTC(A.getUTCFullYear() - 100, A.getUTCMonth(), A.getUTCDate(), A.getUTCHours(), A.getUTCMinutes(), A.getUTCSeconds(), A.getUTCMilliseconds()));
            return A
        }, "adjustRfc850Year"),
        Ot1 = y2((A) => {
            let B = vt1.indexOf(A);
            if (B < 0) throw new TypeError(`Invalid month: ${A}`);
            return B + 1
        }, "parseMonthByShortName"),
        rXQ = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31],
        oXQ = y2((A, B, Q) => {
            let Z = rXQ[B];
            if (B === 1 && tXQ(A)) Z = 29;
            if (Q > Z) throw new TypeError(`Invalid day for ${vt1[B]} in ${A}: ${Q}`)
        }, "validateDayOfMonth"),
        tXQ = y2((A) => {
            return A % 4 === 0 && (A % 100 !== 0 || A % 400 === 0)
        }, "isLeapYear"),
        kN = y2((A, B, Q, Z) => {
            let D = ZHA(Si(A));
            if (D < Q || D > Z) throw new TypeError(`${B} must be between ${Q} and ${Z}, inclusive`);
            return D
        }, "parseDateValue"),
        eXQ = y2((A) => {
            if (A === null || A === void 0) return 0;
            return AHA("0." + A) * 1000
        }, "parseMilliseconds"),
        AVQ = y2((A) => {
            let B = A[0],
                Q = 1;
            if (B == "+") Q = 1;
            else if (B == "-") Q = -1;
            else throw new TypeError(`Offset direction, ${B}, must be "+" or "-"`);
            let Z = Number(A.substring(1, 3)),
                D = Number(A.substring(4, 6));
            return Q * (Z * 60 + D) * 60 * 1000
        }, "parseOffsetToMilliseconds"),
        Si = y2((A) => {
            let B = 0;
            while (B < A.length - 1 && A.charAt(B) === "0") B++;
            if (B === 0) return A;
            return A.slice(B)
        }, "stripLeadingZeroes"),
        BVQ = class A extends Error {
            static {
                y2(this, "ServiceException")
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
        GHA = y2((A, B = {}) => {
            Object.entries(B).filter(([, Z]) => Z !== void 0).forEach(([Z, D]) => {
                if (A[Z] == null || A[Z] === "") A[Z] = D
            });
            let Q = A.message || A.Message || "UnknownError";
            return A.message = Q, delete A.Message, A
        }, "decorateServiceException"),
        FHA = y2(({
            output: A,
            parsedBody: B,
            exceptionCtor: Q,
            errorCode: Z
        }) => {
            let D = ZVQ(A),
                G = D.httpStatusCode ? D.httpStatusCode + "" : void 0,
                F = new Q({
                    name: B?.code || B?.Code || Z || G || "UnknownError",
                    $fault: "client",
                    $metadata: D
                });
            throw GHA(F, B)
        }, "throwDefaultError"),
        QVQ = y2((A) => {
            return ({
                output: B,
                parsedBody: Q,
                errorCode: Z
            }) => {
                FHA({
                    output: B,
                    parsedBody: Q,
                    exceptionCtor: A,
                    errorCode: Z
                })
            }
        }, "withBaseException"),
        ZVQ = y2((A) => ({
            httpStatusCode: A.statusCode,
            requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
            extendedRequestId: A.headers["x-amz-id-2"],
            cfId: A.headers["x-amz-cf-id"]
        }), "deserializeMetadata"),
        DVQ = y2((A) => {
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
        sCA = !1,
        GVQ = y2((A) => {
            if (A && !sCA && parseInt(A.substring(1, A.indexOf("."))) < 16) sCA = !0
        }, "emitWarningIfUnsupportedVersion"),
        FVQ = y2((A) => {
            let B = [];
            for (let Q in Tt1.AlgorithmId) {
                let Z = Tt1.AlgorithmId[Q];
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
        IVQ = y2((A) => {
            let B = {};
            return A.checksumAlgorithms().forEach((Q) => {
                B[Q.algorithmId()] = Q.checksumConstructor()
            }), B
        }, "resolveChecksumRuntimeConfig"),
        YVQ = y2((A) => {
            return {
                setRetryStrategy(B) {
                    A.retryStrategy = B
                },
                retryStrategy() {
                    return A.retryStrategy
                }
            }
        }, "getRetryConfiguration"),
        WVQ = y2((A) => {
            let B = {};
            return B.retryStrategy = A.retryStrategy(), B
        }, "resolveRetryRuntimeConfig"),
        IHA = y2((A) => {
            return Object.assign(FVQ(A), YVQ(A))
        }, "getDefaultExtensionConfiguration"),
        JVQ = IHA,
        XVQ = y2((A) => {
            return Object.assign(IVQ(A), WVQ(A))
        }, "resolveDefaultRuntimeConfig"),
        VVQ = y2((A) => Array.isArray(A) ? A : [A], "getArrayIfSingleItem"),
        YHA = y2((A) => {
            for (let Q in A)
                if (A.hasOwnProperty(Q) && A[Q]["#text"] !== void 0) A[Q] = A[Q]["#text"];
                else if (typeof A[Q] === "object" && A[Q] !== null) A[Q] = YHA(A[Q]);
            return A
        }, "getValueFromTextNode"),
        KVQ = y2((A) => {
            return A != null
        }, "isSerializableHeaderValue"),
        xh = y2(function A(B) {
            return Object.assign(new String(B), {
                deserializeJSON() {
                    return JSON.parse(String(B))
                },
                toString() {
                    return String(B)
                },
                toJSON() {
                    return String(B)
                }
            })
        }, "LazyJsonString");
    xh.from = (A) => {
        if (A && typeof A === "object" && (A instanceof xh || ("deserializeJSON" in A))) return A;
        else if (typeof A === "string" || Object.getPrototypeOf(A) === String.prototype) return xh(String(A));
        return xh(JSON.stringify(A))
    };
    xh.fromObject = xh.from;
    var CVQ = class {
        static {
            y2(this, "NoOpLogger")
        }
        trace() {}
        debug() {}
        info() {}
        warn() {}
        error() {}
    };

    function bt1(A, B, Q) {
        let Z, D, G;
        if (typeof B === "undefined" && typeof Q === "undefined") Z = {}, G = A;
        else if (Z = A, typeof B === "function") return D = B, G = Q, EVQ(Z, D, G);
        else G = B;
        for (let F of Object.keys(G)) {
            if (!Array.isArray(G[F])) {
                Z[F] = G[F];
                continue
            }
            WHA(Z, null, G, F)
        }
        return Z
    }
    y2(bt1, "map");
    var HVQ = y2((A) => {
            let B = {};
            for (let [Q, Z] of Object.entries(A || {})) B[Q] = [, Z];
            return B
        }, "convertMap"),
        zVQ = y2((A, B) => {
            let Q = {};
            for (let Z in B) WHA(Q, A, B, Z);
            return Q
        }, "take"),
        EVQ = y2((A, B, Q) => {
            return bt1(A, Object.entries(Q).reduce((Z, [D, G]) => {
                if (Array.isArray(G)) Z[D] = G;
                else if (typeof G === "function") Z[D] = [B, G()];
                else Z[D] = [B, G];
                return Z
            }, {}))
        }, "mapWithFilter"),
        WHA = y2((A, B, Q, Z) => {
            if (B !== null) {
                let F = Q[Z];
                if (typeof F === "function") F = [, F];
                let [I = UVQ, Y = wVQ, W = Z] = F;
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
        UVQ = y2((A) => A != null, "nonNullish"),
        wVQ = y2((A) => A, "pass");

    function JHA(A) {
        if (A.includes(",") || A.includes('"')) A = `"${A.replace(/"/g,"\\\"")}"`;
        return A
    }
    y2(JHA, "quoteHeader");
    var $VQ = y2((A) => {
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
        qVQ = y2((A) => A.toISOString().replace(".000Z", "Z"), "serializeDateTime"),
        yt1 = y2((A) => {
            if (A == null) return {};
            if (Array.isArray(A)) return A.filter((B) => B != null).map(yt1);
            if (typeof A === "object") {
                let B = {};
                for (let Q of Object.keys(A)) {
                    if (A[Q] == null) continue;
                    B[Q] = yt1(A[Q])
                }
                return B
            }
            return A
        }, "_json");

    function XHA(A, B, Q) {
        if (Q <= 0 || !Number.isInteger(Q)) throw new Error("Invalid number of delimiters (" + Q + ") for splitEvery.");
        let Z = A.split(B);
        if (Q === 1) return Z;
        let D = [],
            G = "";
        for (let F = 0; F < Z.length; F++) {
            if (G === "") G = Z[F];
            else G += B + Z[F];
            if ((F + 1) % Q === 0) D.push(G), G = ""
        }
        if (G !== "") D.push(G);
        return D
    }
    y2(XHA, "splitEvery");
    var NVQ = y2((A) => {
        let B = A.length,
            Q = [],
            Z = !1,
            D = void 0,
            G = 0;
        for (let F = 0; F < B; ++F) {
            let I = A[F];
            switch (I) {
                case '"':
                    if (D !== "\\") Z = !Z;
                    break;
                case ",":
                    if (!Z) Q.push(A.slice(G, F)), G = F + 1;
                    break;
                default:
            }
            D = I
        }
        return Q.push(A.slice(G)), Q.map((F) => {
            F = F.trim();
            let I = F.length;
            if (I < 2) return F;
            if (F[0] === '"' && F[I - 1] === '"') F = F.slice(1, I - 1);
            return F.replace(/\\"/g, '"')
        })
    }, "splitHeader")
});