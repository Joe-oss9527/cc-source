var KD = E((v95, mUA) => {
    var {
        defineProperty: VE1,
        getOwnPropertyDescriptor: xzQ,
        getOwnPropertyNames: vzQ
    } = Object, bzQ = Object.prototype.hasOwnProperty, _2 = (A, B) => VE1(A, "name", {
        value: B,
        configurable: !0
    }), fzQ = (A, B) => {
        for (var Q in B) VE1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, hzQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of vzQ(B))
                if (!bzQ.call(A, D) && D !== Q) VE1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = xzQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, gzQ = (A) => hzQ(VE1({}, "__esModule", {
        value: !0
    }), A), RUA = {};
    fzQ(RUA, {
        Client: () => uzQ,
        Command: () => TUA,
        LazyJsonString: () => bh,
        NoOpLogger: () => bEQ,
        SENSITIVE_STRING: () => dzQ,
        ServiceException: () => LEQ,
        _json: () => Ee1,
        collectBody: () => Xe1.collectBody,
        convertMap: () => fEQ,
        createAggregatedClient: () => czQ,
        dateToUtcString: () => _UA,
        decorateServiceException: () => xUA,
        emitWarningIfUnsupportedVersion: () => TEQ,
        expectBoolean: () => pzQ,
        expectByte: () => ze1,
        expectFloat32: () => JE1,
        expectInt: () => nzQ,
        expectInt32: () => Ce1,
        expectLong: () => UQ1,
        expectNonNull: () => szQ,
        expectNumber: () => EQ1,
        expectObject: () => PUA,
        expectShort: () => He1,
        expectString: () => rzQ,
        expectUnion: () => ozQ,
        extendedEncodeURIComponent: () => Xe1.extendedEncodeURIComponent,
        getArrayIfSingleItem: () => xEQ,
        getDefaultClientConfiguration: () => kEQ,
        getDefaultExtensionConfiguration: () => bUA,
        getValueFromTextNode: () => fUA,
        handleFloat: () => AEQ,
        isSerializableHeaderValue: () => vEQ,
        limitedParseDouble: () => $e1,
        limitedParseFloat: () => BEQ,
        limitedParseFloat32: () => QEQ,
        loadConfigsForDefaultMode: () => OEQ,
        logger: () => wQ1,
        map: () => Ne1,
        parseBoolean: () => lzQ,
        parseEpochTimestamp: () => CEQ,
        parseRfc3339DateTime: () => IEQ,
        parseRfc3339DateTimeWithOffset: () => WEQ,
        parseRfc7231DateTime: () => KEQ,
        quoteHeader: () => gUA,
        resolveDefaultRuntimeConfig: () => _EQ,
        resolvedPath: () => Xe1.resolvedPath,
        serializeDateTime: () => cEQ,
        serializeFloat: () => dEQ,
        splitEvery: () => uUA,
        splitHeader: () => lEQ,
        strictParseByte: () => kUA,
        strictParseDouble: () => we1,
        strictParseFloat: () => tzQ,
        strictParseFloat32: () => SUA,
        strictParseInt: () => ZEQ,
        strictParseInt32: () => DEQ,
        strictParseLong: () => yUA,
        strictParseShort: () => mi,
        take: () => hEQ,
        throwDefaultError: () => vUA,
        withBaseException: () => MEQ
    });
    mUA.exports = gzQ(RUA);
    var OUA = Jw(),
        uzQ = class {
            constructor(A) {
                this.config = A, this.middlewareStack = OUA.constructStack()
            }
            static {
                _2(this, "Client")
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
        Xe1 = T6(),
        Ke1 = Je1(),
        TUA = class {
            constructor() {
                this.middlewareStack = OUA.constructStack()
            }
            static {
                _2(this, "Command")
            }
            static classBuilder() {
                return new mzQ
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
                        [Ke1.SMITHY_CONTEXT_KEY]: {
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
        mzQ = class {
            constructor() {
                this._init = () => {}, this._ep = {}, this._middlewareFn = () => [], this._commandName = "", this._clientName = "", this._additionalContext = {}, this._smithyContext = {}, this._inputFilterSensitiveLog = (A) => A, this._outputFilterSensitiveLog = (A) => A, this._serializer = null, this._deserializer = null
            }
            static {
                _2(this, "ClassBuilder")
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
                return B = class extends TUA {
                    constructor(...[Q]) {
                        super();
                        this.serialize = A._serializer, this.deserialize = A._deserializer, this.input = Q ?? {}, A._init(this)
                    }
                    static {
                        _2(this, "CommandRef")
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
        dzQ = "***SensitiveInformation***",
        czQ = _2((A, B) => {
            for (let Q of Object.keys(A)) {
                let Z = A[Q],
                    D = _2(async function(F, I, Y) {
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
        lzQ = _2((A) => {
            switch (A) {
                case "true":
                    return !0;
                case "false":
                    return !1;
                default:
                    throw new Error(`Unable to parse boolean value "${A}"`)
            }
        }, "parseBoolean"),
        pzQ = _2((A) => {
            if (A === null || A === void 0) return;
            if (typeof A === "number") {
                if (A === 0 || A === 1) wQ1.warn(XE1(`Expected boolean, got ${typeof A}: ${A}`));
                if (A === 0) return !1;
                if (A === 1) return !0
            }
            if (typeof A === "string") {
                let B = A.toLowerCase();
                if (B === "false" || B === "true") wQ1.warn(XE1(`Expected boolean, got ${typeof A}: ${A}`));
                if (B === "false") return !1;
                if (B === "true") return !0
            }
            if (typeof A === "boolean") return A;
            throw new TypeError(`Expected boolean, got ${typeof A}: ${A}`)
        }, "expectBoolean"),
        EQ1 = _2((A) => {
            if (A === null || A === void 0) return;
            if (typeof A === "string") {
                let B = parseFloat(A);
                if (!Number.isNaN(B)) {
                    if (String(B) !== String(A)) wQ1.warn(XE1(`Expected number but observed string: ${A}`));
                    return B
                }
            }
            if (typeof A === "number") return A;
            throw new TypeError(`Expected number, got ${typeof A}: ${A}`)
        }, "expectNumber"),
        izQ = Math.ceil(340282346638528860000000000000000000000),
        JE1 = _2((A) => {
            let B = EQ1(A);
            if (B !== void 0 && !Number.isNaN(B) && B !== 1 / 0 && B !== -1 / 0) {
                if (Math.abs(B) > izQ) throw new TypeError(`Expected 32-bit float, got ${A}`)
            }
            return B
        }, "expectFloat32"),
        UQ1 = _2((A) => {
            if (A === null || A === void 0) return;
            if (Number.isInteger(A) && !Number.isNaN(A)) return A;
            throw new TypeError(`Expected integer, got ${typeof A}: ${A}`)
        }, "expectLong"),
        nzQ = UQ1,
        Ce1 = _2((A) => Ue1(A, 32), "expectInt32"),
        He1 = _2((A) => Ue1(A, 16), "expectShort"),
        ze1 = _2((A) => Ue1(A, 8), "expectByte"),
        Ue1 = _2((A, B) => {
            let Q = UQ1(A);
            if (Q !== void 0 && azQ(Q, B) !== Q) throw new TypeError(`Expected ${B}-bit integer, got ${A}`);
            return Q
        }, "expectSizedInt"),
        azQ = _2((A, B) => {
            switch (B) {
                case 32:
                    return Int32Array.of(A)[0];
                case 16:
                    return Int16Array.of(A)[0];
                case 8:
                    return Int8Array.of(A)[0]
            }
        }, "castInt"),
        szQ = _2((A, B) => {
            if (A === null || A === void 0) {
                if (B) throw new TypeError(`Expected a non-null value for ${B}`);
                throw new TypeError("Expected a non-null value")
            }
            return A
        }, "expectNonNull"),
        PUA = _2((A) => {
            if (A === null || A === void 0) return;
            if (typeof A === "object" && !Array.isArray(A)) return A;
            let B = Array.isArray(A) ? "array" : typeof A;
            throw new TypeError(`Expected object, got ${B}: ${A}`)
        }, "expectObject"),
        rzQ = _2((A) => {
            if (A === null || A === void 0) return;
            if (typeof A === "string") return A;
            if (["boolean", "number", "bigint"].includes(typeof A)) return wQ1.warn(XE1(`Expected string, got ${typeof A}: ${A}`)), String(A);
            throw new TypeError(`Expected string, got ${typeof A}: ${A}`)
        }, "expectString"),
        ozQ = _2((A) => {
            if (A === null || A === void 0) return;
            let B = PUA(A),
                Q = Object.entries(B).filter(([, Z]) => Z != null).map(([Z]) => Z);
            if (Q.length === 0) throw new TypeError("Unions must have exactly one non-null member. None were found.");
            if (Q.length > 1) throw new TypeError(`Unions must have exactly one non-null member. Keys ${Q} were not null.`);
            return B
        }, "expectUnion"),
        we1 = _2((A) => {
            if (typeof A == "string") return EQ1(ci(A));
            return EQ1(A)
        }, "strictParseDouble"),
        tzQ = we1,
        SUA = _2((A) => {
            if (typeof A == "string") return JE1(ci(A));
            return JE1(A)
        }, "strictParseFloat32"),
        ezQ = /(-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?)|(-?Infinity)|(NaN)/g,
        ci = _2((A) => {
            let B = A.match(ezQ);
            if (B === null || B[0].length !== A.length) throw new TypeError("Expected real number, got implicit NaN");
            return parseFloat(A)
        }, "parseNumber"),
        $e1 = _2((A) => {
            if (typeof A == "string") return jUA(A);
            return EQ1(A)
        }, "limitedParseDouble"),
        AEQ = $e1,
        BEQ = $e1,
        QEQ = _2((A) => {
            if (typeof A == "string") return jUA(A);
            return JE1(A)
        }, "limitedParseFloat32"),
        jUA = _2((A) => {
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
        yUA = _2((A) => {
            if (typeof A === "string") return UQ1(ci(A));
            return UQ1(A)
        }, "strictParseLong"),
        ZEQ = yUA,
        DEQ = _2((A) => {
            if (typeof A === "string") return Ce1(ci(A));
            return Ce1(A)
        }, "strictParseInt32"),
        mi = _2((A) => {
            if (typeof A === "string") return He1(ci(A));
            return He1(A)
        }, "strictParseShort"),
        kUA = _2((A) => {
            if (typeof A === "string") return ze1(ci(A));
            return ze1(A)
        }, "strictParseByte"),
        XE1 = _2((A) => {
            return String(new TypeError(A).stack || A).split(`
`).slice(0, 5).filter((B) => !B.includes("stackTraceWarning")).join(`
`)
        }, "stackTraceWarning"),
        wQ1 = {
            warn: console.warn
        },
        GEQ = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
        qe1 = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    function _UA(A) {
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
        return `${GEQ[Z]}, ${Y} ${qe1[Q]} ${B} ${W}:${J}:${X} GMT`
    }
    _2(_UA, "dateToUtcString");
    var FEQ = new RegExp(/^(\d{4})-(\d{2})-(\d{2})[tT](\d{2}):(\d{2}):(\d{2})(?:\.(\d+))?[zZ]$/),
        IEQ = _2((A) => {
            if (A === null || A === void 0) return;
            if (typeof A !== "string") throw new TypeError("RFC-3339 date-times must be expressed as strings");
            let B = FEQ.exec(A);
            if (!B) throw new TypeError("Invalid RFC-3339 date-time value");
            let [Q, Z, D, G, F, I, Y, W] = B, J = mi(di(Z)), X = bN(D, "month", 1, 12), V = bN(G, "day", 1, 31);
            return zQ1(J, X, V, {
                hours: F,
                minutes: I,
                seconds: Y,
                fractionalMilliseconds: W
            })
        }, "parseRfc3339DateTime"),
        YEQ = new RegExp(/^(\d{4})-(\d{2})-(\d{2})[tT](\d{2}):(\d{2}):(\d{2})(?:\.(\d+))?(([-+]\d{2}\:\d{2})|[zZ])$/),
        WEQ = _2((A) => {
            if (A === null || A === void 0) return;
            if (typeof A !== "string") throw new TypeError("RFC-3339 date-times must be expressed as strings");
            let B = YEQ.exec(A);
            if (!B) throw new TypeError("Invalid RFC-3339 date-time value");
            let [Q, Z, D, G, F, I, Y, W, J] = B, X = mi(di(Z)), V = bN(D, "month", 1, 12), K = bN(G, "day", 1, 31), C = zQ1(X, V, K, {
                hours: F,
                minutes: I,
                seconds: Y,
                fractionalMilliseconds: W
            });
            if (J.toUpperCase() != "Z") C.setTime(C.getTime() - NEQ(J));
            return C
        }, "parseRfc3339DateTimeWithOffset"),
        JEQ = new RegExp(/^(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun), (\d{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{4}) (\d{1,2}):(\d{2}):(\d{2})(?:\.(\d+))? GMT$/),
        XEQ = new RegExp(/^(?:Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), (\d{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-(\d{2}) (\d{1,2}):(\d{2}):(\d{2})(?:\.(\d+))? GMT$/),
        VEQ = new RegExp(/^(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ( [1-9]|\d{2}) (\d{1,2}):(\d{2}):(\d{2})(?:\.(\d+))? (\d{4})$/),
        KEQ = _2((A) => {
            if (A === null || A === void 0) return;
            if (typeof A !== "string") throw new TypeError("RFC-7231 date-times must be expressed as strings");
            let B = JEQ.exec(A);
            if (B) {
                let [Q, Z, D, G, F, I, Y, W] = B;
                return zQ1(mi(di(G)), Ve1(D), bN(Z, "day", 1, 31), {
                    hours: F,
                    minutes: I,
                    seconds: Y,
                    fractionalMilliseconds: W
                })
            }
            if (B = XEQ.exec(A), B) {
                let [Q, Z, D, G, F, I, Y, W] = B;
                return EEQ(zQ1(HEQ(G), Ve1(D), bN(Z, "day", 1, 31), {
                    hours: F,
                    minutes: I,
                    seconds: Y,
                    fractionalMilliseconds: W
                }))
            }
            if (B = VEQ.exec(A), B) {
                let [Q, Z, D, G, F, I, Y, W] = B;
                return zQ1(mi(di(W)), Ve1(Z), bN(D.trimLeft(), "day", 1, 31), {
                    hours: G,
                    minutes: F,
                    seconds: I,
                    fractionalMilliseconds: Y
                })
            }
            throw new TypeError("Invalid RFC-7231 date-time value")
        }, "parseRfc7231DateTime"),
        CEQ = _2((A) => {
            if (A === null || A === void 0) return;
            let B;
            if (typeof A === "number") B = A;
            else if (typeof A === "string") B = we1(A);
            else if (typeof A === "object" && A.tag === 1) B = A.value;
            else throw new TypeError("Epoch timestamps must be expressed as floating point numbers or their string representation");
            if (Number.isNaN(B) || B === 1 / 0 || B === -1 / 0) throw new TypeError("Epoch timestamps must be valid, non-Infinite, non-NaN numerics");
            return new Date(Math.round(B * 1000))
        }, "parseEpochTimestamp"),
        zQ1 = _2((A, B, Q, Z) => {
            let D = B - 1;
            return wEQ(A, D, Q), new Date(Date.UTC(A, D, Q, bN(Z.hours, "hour", 0, 23), bN(Z.minutes, "minute", 0, 59), bN(Z.seconds, "seconds", 0, 60), qEQ(Z.fractionalMilliseconds)))
        }, "buildDate"),
        HEQ = _2((A) => {
            let B = new Date().getUTCFullYear(),
                Q = Math.floor(B / 100) * 100 + mi(di(A));
            if (Q < B) return Q + 100;
            return Q
        }, "parseTwoDigitYear"),
        zEQ = 1576800000000,
        EEQ = _2((A) => {
            if (A.getTime() - new Date().getTime() > zEQ) return new Date(Date.UTC(A.getUTCFullYear() - 100, A.getUTCMonth(), A.getUTCDate(), A.getUTCHours(), A.getUTCMinutes(), A.getUTCSeconds(), A.getUTCMilliseconds()));
            return A
        }, "adjustRfc850Year"),
        Ve1 = _2((A) => {
            let B = qe1.indexOf(A);
            if (B < 0) throw new TypeError(`Invalid month: ${A}`);
            return B + 1
        }, "parseMonthByShortName"),
        UEQ = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31],
        wEQ = _2((A, B, Q) => {
            let Z = UEQ[B];
            if (B === 1 && $EQ(A)) Z = 29;
            if (Q > Z) throw new TypeError(`Invalid day for ${qe1[B]} in ${A}: ${Q}`)
        }, "validateDayOfMonth"),
        $EQ = _2((A) => {
            return A % 4 === 0 && (A % 100 !== 0 || A % 400 === 0)
        }, "isLeapYear"),
        bN = _2((A, B, Q, Z) => {
            let D = kUA(di(A));
            if (D < Q || D > Z) throw new TypeError(`${B} must be between ${Q} and ${Z}, inclusive`);
            return D
        }, "parseDateValue"),
        qEQ = _2((A) => {
            if (A === null || A === void 0) return 0;
            return SUA("0." + A) * 1000
        }, "parseMilliseconds"),
        NEQ = _2((A) => {
            let B = A[0],
                Q = 1;
            if (B == "+") Q = 1;
            else if (B == "-") Q = -1;
            else throw new TypeError(`Offset direction, ${B}, must be "+" or "-"`);
            let Z = Number(A.substring(1, 3)),
                D = Number(A.substring(4, 6));
            return Q * (Z * 60 + D) * 60 * 1000
        }, "parseOffsetToMilliseconds"),
        di = _2((A) => {
            let B = 0;
            while (B < A.length - 1 && A.charAt(B) === "0") B++;
            if (B === 0) return A;
            return A.slice(B)
        }, "stripLeadingZeroes"),
        LEQ = class A extends Error {
            static {
                _2(this, "ServiceException")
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
        xUA = _2((A, B = {}) => {
            Object.entries(B).filter(([, Z]) => Z !== void 0).forEach(([Z, D]) => {
                if (A[Z] == null || A[Z] === "") A[Z] = D
            });
            let Q = A.message || A.Message || "UnknownError";
            return A.message = Q, delete A.Message, A
        }, "decorateServiceException"),
        vUA = _2(({
            output: A,
            parsedBody: B,
            exceptionCtor: Q,
            errorCode: Z
        }) => {
            let D = REQ(A),
                G = D.httpStatusCode ? D.httpStatusCode + "" : void 0,
                F = new Q({
                    name: B?.code || B?.Code || Z || G || "UnknownError",
                    $fault: "client",
                    $metadata: D
                });
            throw xUA(F, B)
        }, "throwDefaultError"),
        MEQ = _2((A) => {
            return ({
                output: B,
                parsedBody: Q,
                errorCode: Z
            }) => {
                vUA({
                    output: B,
                    parsedBody: Q,
                    exceptionCtor: A,
                    errorCode: Z
                })
            }
        }, "withBaseException"),
        REQ = _2((A) => ({
            httpStatusCode: A.statusCode,
            requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
            extendedRequestId: A.headers["x-amz-id-2"],
            cfId: A.headers["x-amz-cf-id"]
        }), "deserializeMetadata"),
        OEQ = _2((A) => {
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
        MUA = !1,
        TEQ = _2((A) => {
            if (A && !MUA && parseInt(A.substring(1, A.indexOf("."))) < 16) MUA = !0
        }, "emitWarningIfUnsupportedVersion"),
        PEQ = _2((A) => {
            let B = [];
            for (let Q in Ke1.AlgorithmId) {
                let Z = Ke1.AlgorithmId[Q];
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
        SEQ = _2((A) => {
            let B = {};
            return A.checksumAlgorithms().forEach((Q) => {
                B[Q.algorithmId()] = Q.checksumConstructor()
            }), B
        }, "resolveChecksumRuntimeConfig"),
        jEQ = _2((A) => {
            return {
                setRetryStrategy(B) {
                    A.retryStrategy = B
                },
                retryStrategy() {
                    return A.retryStrategy
                }
            }
        }, "getRetryConfiguration"),
        yEQ = _2((A) => {
            let B = {};
            return B.retryStrategy = A.retryStrategy(), B
        }, "resolveRetryRuntimeConfig"),
        bUA = _2((A) => {
            return Object.assign(PEQ(A), jEQ(A))
        }, "getDefaultExtensionConfiguration"),
        kEQ = bUA,
        _EQ = _2((A) => {
            return Object.assign(SEQ(A), yEQ(A))
        }, "resolveDefaultRuntimeConfig"),
        xEQ = _2((A) => Array.isArray(A) ? A : [A], "getArrayIfSingleItem"),
        fUA = _2((A) => {
            for (let Q in A)
                if (A.hasOwnProperty(Q) && A[Q]["#text"] !== void 0) A[Q] = A[Q]["#text"];
                else if (typeof A[Q] === "object" && A[Q] !== null) A[Q] = fUA(A[Q]);
            return A
        }, "getValueFromTextNode"),
        vEQ = _2((A) => {
            return A != null
        }, "isSerializableHeaderValue"),
        bh = _2(function A(B) {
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
    bh.from = (A) => {
        if (A && typeof A === "object" && (A instanceof bh || ("deserializeJSON" in A))) return A;
        else if (typeof A === "string" || Object.getPrototypeOf(A) === String.prototype) return bh(String(A));
        return bh(JSON.stringify(A))
    };
    bh.fromObject = bh.from;
    var bEQ = class {
        static {
            _2(this, "NoOpLogger")
        }
        trace() {}
        debug() {}
        info() {}
        warn() {}
        error() {}
    };

    function Ne1(A, B, Q) {
        let Z, D, G;
        if (typeof B === "undefined" && typeof Q === "undefined") Z = {}, G = A;
        else if (Z = A, typeof B === "function") return D = B, G = Q, gEQ(Z, D, G);
        else G = B;
        for (let F of Object.keys(G)) {
            if (!Array.isArray(G[F])) {
                Z[F] = G[F];
                continue
            }
            hUA(Z, null, G, F)
        }
        return Z
    }
    _2(Ne1, "map");
    var fEQ = _2((A) => {
            let B = {};
            for (let [Q, Z] of Object.entries(A || {})) B[Q] = [, Z];
            return B
        }, "convertMap"),
        hEQ = _2((A, B) => {
            let Q = {};
            for (let Z in B) hUA(Q, A, B, Z);
            return Q
        }, "take"),
        gEQ = _2((A, B, Q) => {
            return Ne1(A, Object.entries(Q).reduce((Z, [D, G]) => {
                if (Array.isArray(G)) Z[D] = G;
                else if (typeof G === "function") Z[D] = [B, G()];
                else Z[D] = [B, G];
                return Z
            }, {}))
        }, "mapWithFilter"),
        hUA = _2((A, B, Q, Z) => {
            if (B !== null) {
                let F = Q[Z];
                if (typeof F === "function") F = [, F];
                let [I = uEQ, Y = mEQ, W = Z] = F;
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
        uEQ = _2((A) => A != null, "nonNullish"),
        mEQ = _2((A) => A, "pass");

    function gUA(A) {
        if (A.includes(",") || A.includes('"')) A = `"${A.replace(/"/g,"\\\"")}"`;
        return A
    }
    _2(gUA, "quoteHeader");
    var dEQ = _2((A) => {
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
        cEQ = _2((A) => A.toISOString().replace(".000Z", "Z"), "serializeDateTime"),
        Ee1 = _2((A) => {
            if (A == null) return {};
            if (Array.isArray(A)) return A.filter((B) => B != null).map(Ee1);
            if (typeof A === "object") {
                let B = {};
                for (let Q of Object.keys(A)) {
                    if (A[Q] == null) continue;
                    B[Q] = Ee1(A[Q])
                }
                return B
            }
            return A
        }, "_json");

    function uUA(A, B, Q) {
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
    _2(uUA, "splitEvery");
    var lEQ = _2((A) => {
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