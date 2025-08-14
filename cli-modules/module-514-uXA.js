var uXA = E((GB5, gXA) => {
    var {
        defineProperty: Bz1,
        getOwnPropertyDescriptor: CFQ,
        getOwnPropertyNames: HFQ
    } = Object, zFQ = Object.prototype.hasOwnProperty, j2 = (A, B) => Bz1(A, "name", {
        value: B,
        configurable: !0
    }), EFQ = (A, B) => {
        for (var Q in B) Bz1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, UFQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of HFQ(B))
                if (!zFQ.call(A, D) && D !== Q) Bz1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = CFQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, wFQ = (A) => UFQ(Bz1({}, "__esModule", {
        value: !0
    }), A), LXA = {};
    EFQ(LXA, {
        Client: () => $FQ,
        Command: () => RXA,
        LazyJsonString: () => kh,
        NoOpLogger: () => zIQ,
        SENSITIVE_STRING: () => NFQ,
        ServiceException: () => ZIQ,
        _json: () => eo1,
        collectBody: () => no1.collectBody,
        convertMap: () => EIQ,
        createAggregatedClient: () => LFQ,
        dateToUtcString: () => yXA,
        decorateServiceException: () => kXA,
        emitWarningIfUnsupportedVersion: () => IIQ,
        expectBoolean: () => RFQ,
        expectByte: () => to1,
        expectFloat32: () => eH1,
        expectInt: () => TFQ,
        expectInt32: () => ro1,
        expectLong: () => a91,
        expectNonNull: () => SFQ,
        expectNumber: () => n91,
        expectObject: () => OXA,
        expectShort: () => oo1,
        expectString: () => jFQ,
        expectUnion: () => yFQ,
        extendedEncodeURIComponent: () => no1.extendedEncodeURIComponent,
        getArrayIfSingleItem: () => CIQ,
        getDefaultClientConfiguration: () => VIQ,
        getDefaultExtensionConfiguration: () => xXA,
        getValueFromTextNode: () => vXA,
        handleFloat: () => xFQ,
        isSerializableHeaderValue: () => HIQ,
        limitedParseDouble: () => Qt1,
        limitedParseFloat: () => vFQ,
        limitedParseFloat32: () => bFQ,
        loadConfigsForDefaultMode: () => FIQ,
        logger: () => s91,
        map: () => Dt1,
        parseBoolean: () => MFQ,
        parseEpochTimestamp: () => aFQ,
        parseRfc3339DateTime: () => mFQ,
        parseRfc3339DateTimeWithOffset: () => cFQ,
        parseRfc7231DateTime: () => nFQ,
        quoteHeader: () => fXA,
        resolveDefaultRuntimeConfig: () => KIQ,
        resolvedPath: () => no1.resolvedPath,
        serializeDateTime: () => LIQ,
        serializeFloat: () => NIQ,
        splitEvery: () => hXA,
        splitHeader: () => MIQ,
        strictParseByte: () => jXA,
        strictParseDouble: () => Bt1,
        strictParseFloat: () => kFQ,
        strictParseFloat32: () => TXA,
        strictParseInt: () => fFQ,
        strictParseInt32: () => hFQ,
        strictParseLong: () => SXA,
        strictParseShort: () => qi,
        take: () => UIQ,
        throwDefaultError: () => _XA,
        withBaseException: () => DIQ
    });
    gXA.exports = wFQ(LXA);
    var MXA = Jw(),
        $FQ = class {
            constructor(A) {
                this.config = A, this.middlewareStack = MXA.constructStack()
            }
            static {
                j2(this, "Client")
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
        no1 = T6(),
        so1 = io1(),
        RXA = class {
            constructor() {
                this.middlewareStack = MXA.constructStack()
            }
            static {
                j2(this, "Command")
            }
            static classBuilder() {
                return new qFQ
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
                        [so1.SMITHY_CONTEXT_KEY]: {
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
        qFQ = class {
            constructor() {
                this._init = () => {}, this._ep = {}, this._middlewareFn = () => [], this._commandName = "", this._clientName = "", this._additionalContext = {}, this._smithyContext = {}, this._inputFilterSensitiveLog = (A) => A, this._outputFilterSensitiveLog = (A) => A, this._serializer = null, this._deserializer = null
            }
            static {
                j2(this, "ClassBuilder")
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
                return B = class extends RXA {
                    constructor(...[Q]) {
                        super();
                        this.serialize = A._serializer, this.deserialize = A._deserializer, this.input = Q ?? {}, A._init(this)
                    }
                    static {
                        j2(this, "CommandRef")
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
        NFQ = "***SensitiveInformation***",
        LFQ = j2((A, B) => {
            for (let Q of Object.keys(A)) {
                let Z = A[Q],
                    D = j2(async function(F, I, Y) {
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
        MFQ = j2((A) => {
            switch (A) {
                case "true":
                    return !0;
                case "false":
                    return !1;
                default:
                    throw new Error(`Unable to parse boolean value "${A}"`)
            }
        }, "parseBoolean"),
        RFQ = j2((A) => {
            if (A === null || A === void 0) return;
            if (typeof A === "number") {
                if (A === 0 || A === 1) s91.warn(Az1(`Expected boolean, got ${typeof A}: ${A}`));
                if (A === 0) return !1;
                if (A === 1) return !0
            }
            if (typeof A === "string") {
                let B = A.toLowerCase();
                if (B === "false" || B === "true") s91.warn(Az1(`Expected boolean, got ${typeof A}: ${A}`));
                if (B === "false") return !1;
                if (B === "true") return !0
            }
            if (typeof A === "boolean") return A;
            throw new TypeError(`Expected boolean, got ${typeof A}: ${A}`)
        }, "expectBoolean"),
        n91 = j2((A) => {
            if (A === null || A === void 0) return;
            if (typeof A === "string") {
                let B = parseFloat(A);
                if (!Number.isNaN(B)) {
                    if (String(B) !== String(A)) s91.warn(Az1(`Expected number but observed string: ${A}`));
                    return B
                }
            }
            if (typeof A === "number") return A;
            throw new TypeError(`Expected number, got ${typeof A}: ${A}`)
        }, "expectNumber"),
        OFQ = Math.ceil(340282346638528860000000000000000000000),
        eH1 = j2((A) => {
            let B = n91(A);
            if (B !== void 0 && !Number.isNaN(B) && B !== 1 / 0 && B !== -1 / 0) {
                if (Math.abs(B) > OFQ) throw new TypeError(`Expected 32-bit float, got ${A}`)
            }
            return B
        }, "expectFloat32"),
        a91 = j2((A) => {
            if (A === null || A === void 0) return;
            if (Number.isInteger(A) && !Number.isNaN(A)) return A;
            throw new TypeError(`Expected integer, got ${typeof A}: ${A}`)
        }, "expectLong"),
        TFQ = a91,
        ro1 = j2((A) => At1(A, 32), "expectInt32"),
        oo1 = j2((A) => At1(A, 16), "expectShort"),
        to1 = j2((A) => At1(A, 8), "expectByte"),
        At1 = j2((A, B) => {
            let Q = a91(A);
            if (Q !== void 0 && PFQ(Q, B) !== Q) throw new TypeError(`Expected ${B}-bit integer, got ${A}`);
            return Q
        }, "expectSizedInt"),
        PFQ = j2((A, B) => {
            switch (B) {
                case 32:
                    return Int32Array.of(A)[0];
                case 16:
                    return Int16Array.of(A)[0];
                case 8:
                    return Int8Array.of(A)[0]
            }
        }, "castInt"),
        SFQ = j2((A, B) => {
            if (A === null || A === void 0) {
                if (B) throw new TypeError(`Expected a non-null value for ${B}`);
                throw new TypeError("Expected a non-null value")
            }
            return A
        }, "expectNonNull"),
        OXA = j2((A) => {
            if (A === null || A === void 0) return;
            if (typeof A === "object" && !Array.isArray(A)) return A;
            let B = Array.isArray(A) ? "array" : typeof A;
            throw new TypeError(`Expected object, got ${B}: ${A}`)
        }, "expectObject"),
        jFQ = j2((A) => {
            if (A === null || A === void 0) return;
            if (typeof A === "string") return A;
            if (["boolean", "number", "bigint"].includes(typeof A)) return s91.warn(Az1(`Expected string, got ${typeof A}: ${A}`)), String(A);
            throw new TypeError(`Expected string, got ${typeof A}: ${A}`)
        }, "expectString"),
        yFQ = j2((A) => {
            if (A === null || A === void 0) return;
            let B = OXA(A),
                Q = Object.entries(B).filter(([, Z]) => Z != null).map(([Z]) => Z);
            if (Q.length === 0) throw new TypeError("Unions must have exactly one non-null member. None were found.");
            if (Q.length > 1) throw new TypeError(`Unions must have exactly one non-null member. Keys ${Q} were not null.`);
            return B
        }, "expectUnion"),
        Bt1 = j2((A) => {
            if (typeof A == "string") return n91(Li(A));
            return n91(A)
        }, "strictParseDouble"),
        kFQ = Bt1,
        TXA = j2((A) => {
            if (typeof A == "string") return eH1(Li(A));
            return eH1(A)
        }, "strictParseFloat32"),
        _FQ = /(-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?)|(-?Infinity)|(NaN)/g,
        Li = j2((A) => {
            let B = A.match(_FQ);
            if (B === null || B[0].length !== A.length) throw new TypeError("Expected real number, got implicit NaN");
            return parseFloat(A)
        }, "parseNumber"),
        Qt1 = j2((A) => {
            if (typeof A == "string") return PXA(A);
            return n91(A)
        }, "limitedParseDouble"),
        xFQ = Qt1,
        vFQ = Qt1,
        bFQ = j2((A) => {
            if (typeof A == "string") return PXA(A);
            return eH1(A)
        }, "limitedParseFloat32"),
        PXA = j2((A) => {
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
        SXA = j2((A) => {
            if (typeof A === "string") return a91(Li(A));
            return a91(A)
        }, "strictParseLong"),
        fFQ = SXA,
        hFQ = j2((A) => {
            if (typeof A === "string") return ro1(Li(A));
            return ro1(A)
        }, "strictParseInt32"),
        qi = j2((A) => {
            if (typeof A === "string") return oo1(Li(A));
            return oo1(A)
        }, "strictParseShort"),
        jXA = j2((A) => {
            if (typeof A === "string") return to1(Li(A));
            return to1(A)
        }, "strictParseByte"),
        Az1 = j2((A) => {
            return String(new TypeError(A).stack || A).split(`
`).slice(0, 5).filter((B) => !B.includes("stackTraceWarning")).join(`
`)
        }, "stackTraceWarning"),
        s91 = {
            warn: console.warn
        },
        gFQ = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
        Zt1 = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    function yXA(A) {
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
        return `${gFQ[Z]}, ${Y} ${Zt1[Q]} ${B} ${W}:${J}:${X} GMT`
    }
    j2(yXA, "dateToUtcString");
    var uFQ = new RegExp(/^(\d{4})-(\d{2})-(\d{2})[tT](\d{2}):(\d{2}):(\d{2})(?:\.(\d+))?[zZ]$/),
        mFQ = j2((A) => {
            if (A === null || A === void 0) return;
            if (typeof A !== "string") throw new TypeError("RFC-3339 date-times must be expressed as strings");
            let B = uFQ.exec(A);
            if (!B) throw new TypeError("Invalid RFC-3339 date-time value");
            let [Q, Z, D, G, F, I, Y, W] = B, J = qi(Ni(Z)), X = yN(D, "month", 1, 12), V = yN(G, "day", 1, 31);
            return i91(J, X, V, {
                hours: F,
                minutes: I,
                seconds: Y,
                fractionalMilliseconds: W
            })
        }, "parseRfc3339DateTime"),
        dFQ = new RegExp(/^(\d{4})-(\d{2})-(\d{2})[tT](\d{2}):(\d{2}):(\d{2})(?:\.(\d+))?(([-+]\d{2}\:\d{2})|[zZ])$/),
        cFQ = j2((A) => {
            if (A === null || A === void 0) return;
            if (typeof A !== "string") throw new TypeError("RFC-3339 date-times must be expressed as strings");
            let B = dFQ.exec(A);
            if (!B) throw new TypeError("Invalid RFC-3339 date-time value");
            let [Q, Z, D, G, F, I, Y, W, J] = B, X = qi(Ni(Z)), V = yN(D, "month", 1, 12), K = yN(G, "day", 1, 31), C = i91(X, V, K, {
                hours: F,
                minutes: I,
                seconds: Y,
                fractionalMilliseconds: W
            });
            if (J.toUpperCase() != "Z") C.setTime(C.getTime() - QIQ(J));
            return C
        }, "parseRfc3339DateTimeWithOffset"),
        lFQ = new RegExp(/^(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun), (\d{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{4}) (\d{1,2}):(\d{2}):(\d{2})(?:\.(\d+))? GMT$/),
        pFQ = new RegExp(/^(?:Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), (\d{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-(\d{2}) (\d{1,2}):(\d{2}):(\d{2})(?:\.(\d+))? GMT$/),
        iFQ = new RegExp(/^(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ( [1-9]|\d{2}) (\d{1,2}):(\d{2}):(\d{2})(?:\.(\d+))? (\d{4})$/),
        nFQ = j2((A) => {
            if (A === null || A === void 0) return;
            if (typeof A !== "string") throw new TypeError("RFC-7231 date-times must be expressed as strings");
            let B = lFQ.exec(A);
            if (B) {
                let [Q, Z, D, G, F, I, Y, W] = B;
                return i91(qi(Ni(G)), ao1(D), yN(Z, "day", 1, 31), {
                    hours: F,
                    minutes: I,
                    seconds: Y,
                    fractionalMilliseconds: W
                })
            }
            if (B = pFQ.exec(A), B) {
                let [Q, Z, D, G, F, I, Y, W] = B;
                return oFQ(i91(sFQ(G), ao1(D), yN(Z, "day", 1, 31), {
                    hours: F,
                    minutes: I,
                    seconds: Y,
                    fractionalMilliseconds: W
                }))
            }
            if (B = iFQ.exec(A), B) {
                let [Q, Z, D, G, F, I, Y, W] = B;
                return i91(qi(Ni(W)), ao1(Z), yN(D.trimLeft(), "day", 1, 31), {
                    hours: G,
                    minutes: F,
                    seconds: I,
                    fractionalMilliseconds: Y
                })
            }
            throw new TypeError("Invalid RFC-7231 date-time value")
        }, "parseRfc7231DateTime"),
        aFQ = j2((A) => {
            if (A === null || A === void 0) return;
            let B;
            if (typeof A === "number") B = A;
            else if (typeof A === "string") B = Bt1(A);
            else if (typeof A === "object" && A.tag === 1) B = A.value;
            else throw new TypeError("Epoch timestamps must be expressed as floating point numbers or their string representation");
            if (Number.isNaN(B) || B === 1 / 0 || B === -1 / 0) throw new TypeError("Epoch timestamps must be valid, non-Infinite, non-NaN numerics");
            return new Date(Math.round(B * 1000))
        }, "parseEpochTimestamp"),
        i91 = j2((A, B, Q, Z) => {
            let D = B - 1;
            return eFQ(A, D, Q), new Date(Date.UTC(A, D, Q, yN(Z.hours, "hour", 0, 23), yN(Z.minutes, "minute", 0, 59), yN(Z.seconds, "seconds", 0, 60), BIQ(Z.fractionalMilliseconds)))
        }, "buildDate"),
        sFQ = j2((A) => {
            let B = new Date().getUTCFullYear(),
                Q = Math.floor(B / 100) * 100 + qi(Ni(A));
            if (Q < B) return Q + 100;
            return Q
        }, "parseTwoDigitYear"),
        rFQ = 1576800000000,
        oFQ = j2((A) => {
            if (A.getTime() - new Date().getTime() > rFQ) return new Date(Date.UTC(A.getUTCFullYear() - 100, A.getUTCMonth(), A.getUTCDate(), A.getUTCHours(), A.getUTCMinutes(), A.getUTCSeconds(), A.getUTCMilliseconds()));
            return A
        }, "adjustRfc850Year"),
        ao1 = j2((A) => {
            let B = Zt1.indexOf(A);
            if (B < 0) throw new TypeError(`Invalid month: ${A}`);
            return B + 1
        }, "parseMonthByShortName"),
        tFQ = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31],
        eFQ = j2((A, B, Q) => {
            let Z = tFQ[B];
            if (B === 1 && AIQ(A)) Z = 29;
            if (Q > Z) throw new TypeError(`Invalid day for ${Zt1[B]} in ${A}: ${Q}`)
        }, "validateDayOfMonth"),
        AIQ = j2((A) => {
            return A % 4 === 0 && (A % 100 !== 0 || A % 400 === 0)
        }, "isLeapYear"),
        yN = j2((A, B, Q, Z) => {
            let D = jXA(Ni(A));
            if (D < Q || D > Z) throw new TypeError(`${B} must be between ${Q} and ${Z}, inclusive`);
            return D
        }, "parseDateValue"),
        BIQ = j2((A) => {
            if (A === null || A === void 0) return 0;
            return TXA("0." + A) * 1000
        }, "parseMilliseconds"),
        QIQ = j2((A) => {
            let B = A[0],
                Q = 1;
            if (B == "+") Q = 1;
            else if (B == "-") Q = -1;
            else throw new TypeError(`Offset direction, ${B}, must be "+" or "-"`);
            let Z = Number(A.substring(1, 3)),
                D = Number(A.substring(4, 6));
            return Q * (Z * 60 + D) * 60 * 1000
        }, "parseOffsetToMilliseconds"),
        Ni = j2((A) => {
            let B = 0;
            while (B < A.length - 1 && A.charAt(B) === "0") B++;
            if (B === 0) return A;
            return A.slice(B)
        }, "stripLeadingZeroes"),
        ZIQ = class A extends Error {
            static {
                j2(this, "ServiceException")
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
        kXA = j2((A, B = {}) => {
            Object.entries(B).filter(([, Z]) => Z !== void 0).forEach(([Z, D]) => {
                if (A[Z] == null || A[Z] === "") A[Z] = D
            });
            let Q = A.message || A.Message || "UnknownError";
            return A.message = Q, delete A.Message, A
        }, "decorateServiceException"),
        _XA = j2(({
            output: A,
            parsedBody: B,
            exceptionCtor: Q,
            errorCode: Z
        }) => {
            let D = GIQ(A),
                G = D.httpStatusCode ? D.httpStatusCode + "" : void 0,
                F = new Q({
                    name: B?.code || B?.Code || Z || G || "UnknownError",
                    $fault: "client",
                    $metadata: D
                });
            throw kXA(F, B)
        }, "throwDefaultError"),
        DIQ = j2((A) => {
            return ({
                output: B,
                parsedBody: Q,
                errorCode: Z
            }) => {
                _XA({
                    output: B,
                    parsedBody: Q,
                    exceptionCtor: A,
                    errorCode: Z
                })
            }
        }, "withBaseException"),
        GIQ = j2((A) => ({
            httpStatusCode: A.statusCode,
            requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
            extendedRequestId: A.headers["x-amz-id-2"],
            cfId: A.headers["x-amz-cf-id"]
        }), "deserializeMetadata"),
        FIQ = j2((A) => {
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
        NXA = !1,
        IIQ = j2((A) => {
            if (A && !NXA && parseInt(A.substring(1, A.indexOf("."))) < 16) NXA = !0
        }, "emitWarningIfUnsupportedVersion"),
        YIQ = j2((A) => {
            let B = [];
            for (let Q in so1.AlgorithmId) {
                let Z = so1.AlgorithmId[Q];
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
        WIQ = j2((A) => {
            let B = {};
            return A.checksumAlgorithms().forEach((Q) => {
                B[Q.algorithmId()] = Q.checksumConstructor()
            }), B
        }, "resolveChecksumRuntimeConfig"),
        JIQ = j2((A) => {
            return {
                setRetryStrategy(B) {
                    A.retryStrategy = B
                },
                retryStrategy() {
                    return A.retryStrategy
                }
            }
        }, "getRetryConfiguration"),
        XIQ = j2((A) => {
            let B = {};
            return B.retryStrategy = A.retryStrategy(), B
        }, "resolveRetryRuntimeConfig"),
        xXA = j2((A) => {
            return Object.assign(YIQ(A), JIQ(A))
        }, "getDefaultExtensionConfiguration"),
        VIQ = xXA,
        KIQ = j2((A) => {
            return Object.assign(WIQ(A), XIQ(A))
        }, "resolveDefaultRuntimeConfig"),
        CIQ = j2((A) => Array.isArray(A) ? A : [A], "getArrayIfSingleItem"),
        vXA = j2((A) => {
            for (let Q in A)
                if (A.hasOwnProperty(Q) && A[Q]["#text"] !== void 0) A[Q] = A[Q]["#text"];
                else if (typeof A[Q] === "object" && A[Q] !== null) A[Q] = vXA(A[Q]);
            return A
        }, "getValueFromTextNode"),
        HIQ = j2((A) => {
            return A != null
        }, "isSerializableHeaderValue"),
        kh = j2(function A(B) {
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
    kh.from = (A) => {
        if (A && typeof A === "object" && (A instanceof kh || ("deserializeJSON" in A))) return A;
        else if (typeof A === "string" || Object.getPrototypeOf(A) === String.prototype) return kh(String(A));
        return kh(JSON.stringify(A))
    };
    kh.fromObject = kh.from;
    var zIQ = class {
        static {
            j2(this, "NoOpLogger")
        }
        trace() {}
        debug() {}
        info() {}
        warn() {}
        error() {}
    };

    function Dt1(A, B, Q) {
        let Z, D, G;
        if (typeof B === "undefined" && typeof Q === "undefined") Z = {}, G = A;
        else if (Z = A, typeof B === "function") return D = B, G = Q, wIQ(Z, D, G);
        else G = B;
        for (let F of Object.keys(G)) {
            if (!Array.isArray(G[F])) {
                Z[F] = G[F];
                continue
            }
            bXA(Z, null, G, F)
        }
        return Z
    }
    j2(Dt1, "map");
    var EIQ = j2((A) => {
            let B = {};
            for (let [Q, Z] of Object.entries(A || {})) B[Q] = [, Z];
            return B
        }, "convertMap"),
        UIQ = j2((A, B) => {
            let Q = {};
            for (let Z in B) bXA(Q, A, B, Z);
            return Q
        }, "take"),
        wIQ = j2((A, B, Q) => {
            return Dt1(A, Object.entries(Q).reduce((Z, [D, G]) => {
                if (Array.isArray(G)) Z[D] = G;
                else if (typeof G === "function") Z[D] = [B, G()];
                else Z[D] = [B, G];
                return Z
            }, {}))
        }, "mapWithFilter"),
        bXA = j2((A, B, Q, Z) => {
            if (B !== null) {
                let F = Q[Z];
                if (typeof F === "function") F = [, F];
                let [I = $IQ, Y = qIQ, W = Z] = F;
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
        $IQ = j2((A) => A != null, "nonNullish"),
        qIQ = j2((A) => A, "pass");

    function fXA(A) {
        if (A.includes(",") || A.includes('"')) A = `"${A.replace(/"/g,"\\\"")}"`;
        return A
    }
    j2(fXA, "quoteHeader");
    var NIQ = j2((A) => {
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
        LIQ = j2((A) => A.toISOString().replace(".000Z", "Z"), "serializeDateTime"),
        eo1 = j2((A) => {
            if (A == null) return {};
            if (Array.isArray(A)) return A.filter((B) => B != null).map(eo1);
            if (typeof A === "object") {
                let B = {};
                for (let Q of Object.keys(A)) {
                    if (A[Q] == null) continue;
                    B[Q] = eo1(A[Q])
                }
                return B
            }
            return A
        }, "_json");

    function hXA(A, B, Q) {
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
    j2(hXA, "splitEvery");
    var MIQ = j2((A) => {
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