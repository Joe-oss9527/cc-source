var XQ1 = E((W95, dzA) => {
    var {
        defineProperty: rz1,
        getOwnPropertyDescriptor: yKQ,
        getOwnPropertyNames: kKQ
    } = Object, _KQ = Object.prototype.hasOwnProperty, k2 = (A, B) => rz1(A, "name", {
        value: B,
        configurable: !0
    }), xKQ = (A, B) => {
        for (var Q in B) rz1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, vKQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of kKQ(B))
                if (!_KQ.call(A, D) && D !== Q) rz1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = yKQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, bKQ = (A) => vKQ(rz1({}, "__esModule", {
        value: !0
    }), A), OzA = {};
    xKQ(OzA, {
        Client: () => fKQ,
        Command: () => PzA,
        LazyJsonString: () => vh,
        NoOpLogger: () => _CQ,
        SENSITIVE_STRING: () => gKQ,
        ServiceException: () => $CQ,
        _json: () => ot1,
        collectBody: () => pt1.collectBody,
        convertMap: () => xCQ,
        createAggregatedClient: () => uKQ,
        dateToUtcString: () => xzA,
        decorateServiceException: () => vzA,
        emitWarningIfUnsupportedVersion: () => MCQ,
        expectBoolean: () => dKQ,
        expectByte: () => rt1,
        expectFloat32: () => az1,
        expectInt: () => lKQ,
        expectInt32: () => at1,
        expectLong: () => WQ1,
        expectNonNull: () => iKQ,
        expectNumber: () => YQ1,
        expectObject: () => SzA,
        expectShort: () => st1,
        expectString: () => nKQ,
        expectUnion: () => aKQ,
        extendedEncodeURIComponent: () => pt1.extendedEncodeURIComponent,
        getArrayIfSingleItem: () => yCQ,
        getDefaultClientConfiguration: () => SCQ,
        getDefaultExtensionConfiguration: () => fzA,
        getValueFromTextNode: () => hzA,
        handleFloat: () => oKQ,
        isSerializableHeaderValue: () => kCQ,
        limitedParseDouble: () => Ae1,
        limitedParseFloat: () => tKQ,
        limitedParseFloat32: () => eKQ,
        loadConfigsForDefaultMode: () => LCQ,
        logger: () => JQ1,
        map: () => Qe1,
        parseBoolean: () => mKQ,
        parseEpochTimestamp: () => XCQ,
        parseRfc3339DateTime: () => DCQ,
        parseRfc3339DateTimeWithOffset: () => FCQ,
        parseRfc7231DateTime: () => JCQ,
        quoteHeader: () => uzA,
        resolveDefaultRuntimeConfig: () => jCQ,
        resolvedPath: () => pt1.resolvedPath,
        serializeDateTime: () => uCQ,
        serializeFloat: () => gCQ,
        splitEvery: () => mzA,
        splitHeader: () => mCQ,
        strictParseByte: () => _zA,
        strictParseDouble: () => et1,
        strictParseFloat: () => sKQ,
        strictParseFloat32: () => jzA,
        strictParseInt: () => ACQ,
        strictParseInt32: () => BCQ,
        strictParseLong: () => kzA,
        strictParseShort: () => _i,
        take: () => vCQ,
        throwDefaultError: () => bzA,
        withBaseException: () => qCQ
    });
    dzA.exports = bKQ(OzA);
    var TzA = Jw(),
        fKQ = class {
            constructor(A) {
                this.config = A, this.middlewareStack = TzA.constructStack()
            }
            static {
                k2(this, "Client")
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
        pt1 = T6(),
        nt1 = lt1(),
        PzA = class {
            constructor() {
                this.middlewareStack = TzA.constructStack()
            }
            static {
                k2(this, "Command")
            }
            static classBuilder() {
                return new hKQ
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
                        [nt1.SMITHY_CONTEXT_KEY]: {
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
        hKQ = class {
            constructor() {
                this._init = () => {}, this._ep = {}, this._middlewareFn = () => [], this._commandName = "", this._clientName = "", this._additionalContext = {}, this._smithyContext = {}, this._inputFilterSensitiveLog = (A) => A, this._outputFilterSensitiveLog = (A) => A, this._serializer = null, this._deserializer = null
            }
            static {
                k2(this, "ClassBuilder")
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
                return B = class extends PzA {
                    constructor(...[Q]) {
                        super();
                        this.serialize = A._serializer, this.deserialize = A._deserializer, this.input = Q ?? {}, A._init(this)
                    }
                    static {
                        k2(this, "CommandRef")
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
        gKQ = "***SensitiveInformation***",
        uKQ = k2((A, B) => {
            for (let Q of Object.keys(A)) {
                let Z = A[Q],
                    D = k2(async function(F, I, Y) {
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
        mKQ = k2((A) => {
            switch (A) {
                case "true":
                    return !0;
                case "false":
                    return !1;
                default:
                    throw new Error(`Unable to parse boolean value "${A}"`)
            }
        }, "parseBoolean"),
        dKQ = k2((A) => {
            if (A === null || A === void 0) return;
            if (typeof A === "number") {
                if (A === 0 || A === 1) JQ1.warn(sz1(`Expected boolean, got ${typeof A}: ${A}`));
                if (A === 0) return !1;
                if (A === 1) return !0
            }
            if (typeof A === "string") {
                let B = A.toLowerCase();
                if (B === "false" || B === "true") JQ1.warn(sz1(`Expected boolean, got ${typeof A}: ${A}`));
                if (B === "false") return !1;
                if (B === "true") return !0
            }
            if (typeof A === "boolean") return A;
            throw new TypeError(`Expected boolean, got ${typeof A}: ${A}`)
        }, "expectBoolean"),
        YQ1 = k2((A) => {
            if (A === null || A === void 0) return;
            if (typeof A === "string") {
                let B = parseFloat(A);
                if (!Number.isNaN(B)) {
                    if (String(B) !== String(A)) JQ1.warn(sz1(`Expected number but observed string: ${A}`));
                    return B
                }
            }
            if (typeof A === "number") return A;
            throw new TypeError(`Expected number, got ${typeof A}: ${A}`)
        }, "expectNumber"),
        cKQ = Math.ceil(340282346638528860000000000000000000000),
        az1 = k2((A) => {
            let B = YQ1(A);
            if (B !== void 0 && !Number.isNaN(B) && B !== 1 / 0 && B !== -1 / 0) {
                if (Math.abs(B) > cKQ) throw new TypeError(`Expected 32-bit float, got ${A}`)
            }
            return B
        }, "expectFloat32"),
        WQ1 = k2((A) => {
            if (A === null || A === void 0) return;
            if (Number.isInteger(A) && !Number.isNaN(A)) return A;
            throw new TypeError(`Expected integer, got ${typeof A}: ${A}`)
        }, "expectLong"),
        lKQ = WQ1,
        at1 = k2((A) => tt1(A, 32), "expectInt32"),
        st1 = k2((A) => tt1(A, 16), "expectShort"),
        rt1 = k2((A) => tt1(A, 8), "expectByte"),
        tt1 = k2((A, B) => {
            let Q = WQ1(A);
            if (Q !== void 0 && pKQ(Q, B) !== Q) throw new TypeError(`Expected ${B}-bit integer, got ${A}`);
            return Q
        }, "expectSizedInt"),
        pKQ = k2((A, B) => {
            switch (B) {
                case 32:
                    return Int32Array.of(A)[0];
                case 16:
                    return Int16Array.of(A)[0];
                case 8:
                    return Int8Array.of(A)[0]
            }
        }, "castInt"),
        iKQ = k2((A, B) => {
            if (A === null || A === void 0) {
                if (B) throw new TypeError(`Expected a non-null value for ${B}`);
                throw new TypeError("Expected a non-null value")
            }
            return A
        }, "expectNonNull"),
        SzA = k2((A) => {
            if (A === null || A === void 0) return;
            if (typeof A === "object" && !Array.isArray(A)) return A;
            let B = Array.isArray(A) ? "array" : typeof A;
            throw new TypeError(`Expected object, got ${B}: ${A}`)
        }, "expectObject"),
        nKQ = k2((A) => {
            if (A === null || A === void 0) return;
            if (typeof A === "string") return A;
            if (["boolean", "number", "bigint"].includes(typeof A)) return JQ1.warn(sz1(`Expected string, got ${typeof A}: ${A}`)), String(A);
            throw new TypeError(`Expected string, got ${typeof A}: ${A}`)
        }, "expectString"),
        aKQ = k2((A) => {
            if (A === null || A === void 0) return;
            let B = SzA(A),
                Q = Object.entries(B).filter(([, Z]) => Z != null).map(([Z]) => Z);
            if (Q.length === 0) throw new TypeError("Unions must have exactly one non-null member. None were found.");
            if (Q.length > 1) throw new TypeError(`Unions must have exactly one non-null member. Keys ${Q} were not null.`);
            return B
        }, "expectUnion"),
        et1 = k2((A) => {
            if (typeof A == "string") return YQ1(vi(A));
            return YQ1(A)
        }, "strictParseDouble"),
        sKQ = et1,
        jzA = k2((A) => {
            if (typeof A == "string") return az1(vi(A));
            return az1(A)
        }, "strictParseFloat32"),
        rKQ = /(-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?)|(-?Infinity)|(NaN)/g,
        vi = k2((A) => {
            let B = A.match(rKQ);
            if (B === null || B[0].length !== A.length) throw new TypeError("Expected real number, got implicit NaN");
            return parseFloat(A)
        }, "parseNumber"),
        Ae1 = k2((A) => {
            if (typeof A == "string") return yzA(A);
            return YQ1(A)
        }, "limitedParseDouble"),
        oKQ = Ae1,
        tKQ = Ae1,
        eKQ = k2((A) => {
            if (typeof A == "string") return yzA(A);
            return az1(A)
        }, "limitedParseFloat32"),
        yzA = k2((A) => {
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
        kzA = k2((A) => {
            if (typeof A === "string") return WQ1(vi(A));
            return WQ1(A)
        }, "strictParseLong"),
        ACQ = kzA,
        BCQ = k2((A) => {
            if (typeof A === "string") return at1(vi(A));
            return at1(A)
        }, "strictParseInt32"),
        _i = k2((A) => {
            if (typeof A === "string") return st1(vi(A));
            return st1(A)
        }, "strictParseShort"),
        _zA = k2((A) => {
            if (typeof A === "string") return rt1(vi(A));
            return rt1(A)
        }, "strictParseByte"),
        sz1 = k2((A) => {
            return String(new TypeError(A).stack || A).split(`
`).slice(0, 5).filter((B) => !B.includes("stackTraceWarning")).join(`
`)
        }, "stackTraceWarning"),
        JQ1 = {
            warn: console.warn
        },
        QCQ = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
        Be1 = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    function xzA(A) {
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
        return `${QCQ[Z]}, ${Y} ${Be1[Q]} ${B} ${W}:${J}:${X} GMT`
    }
    k2(xzA, "dateToUtcString");
    var ZCQ = new RegExp(/^(\d{4})-(\d{2})-(\d{2})[tT](\d{2}):(\d{2}):(\d{2})(?:\.(\d+))?[zZ]$/),
        DCQ = k2((A) => {
            if (A === null || A === void 0) return;
            if (typeof A !== "string") throw new TypeError("RFC-3339 date-times must be expressed as strings");
            let B = ZCQ.exec(A);
            if (!B) throw new TypeError("Invalid RFC-3339 date-time value");
            let [Q, Z, D, G, F, I, Y, W] = B, J = _i(xi(Z)), X = xN(D, "month", 1, 12), V = xN(G, "day", 1, 31);
            return IQ1(J, X, V, {
                hours: F,
                minutes: I,
                seconds: Y,
                fractionalMilliseconds: W
            })
        }, "parseRfc3339DateTime"),
        GCQ = new RegExp(/^(\d{4})-(\d{2})-(\d{2})[tT](\d{2}):(\d{2}):(\d{2})(?:\.(\d+))?(([-+]\d{2}\:\d{2})|[zZ])$/),
        FCQ = k2((A) => {
            if (A === null || A === void 0) return;
            if (typeof A !== "string") throw new TypeError("RFC-3339 date-times must be expressed as strings");
            let B = GCQ.exec(A);
            if (!B) throw new TypeError("Invalid RFC-3339 date-time value");
            let [Q, Z, D, G, F, I, Y, W, J] = B, X = _i(xi(Z)), V = xN(D, "month", 1, 12), K = xN(G, "day", 1, 31), C = IQ1(X, V, K, {
                hours: F,
                minutes: I,
                seconds: Y,
                fractionalMilliseconds: W
            });
            if (J.toUpperCase() != "Z") C.setTime(C.getTime() - wCQ(J));
            return C
        }, "parseRfc3339DateTimeWithOffset"),
        ICQ = new RegExp(/^(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun), (\d{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{4}) (\d{1,2}):(\d{2}):(\d{2})(?:\.(\d+))? GMT$/),
        YCQ = new RegExp(/^(?:Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), (\d{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-(\d{2}) (\d{1,2}):(\d{2}):(\d{2})(?:\.(\d+))? GMT$/),
        WCQ = new RegExp(/^(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ( [1-9]|\d{2}) (\d{1,2}):(\d{2}):(\d{2})(?:\.(\d+))? (\d{4})$/),
        JCQ = k2((A) => {
            if (A === null || A === void 0) return;
            if (typeof A !== "string") throw new TypeError("RFC-7231 date-times must be expressed as strings");
            let B = ICQ.exec(A);
            if (B) {
                let [Q, Z, D, G, F, I, Y, W] = B;
                return IQ1(_i(xi(G)), it1(D), xN(Z, "day", 1, 31), {
                    hours: F,
                    minutes: I,
                    seconds: Y,
                    fractionalMilliseconds: W
                })
            }
            if (B = YCQ.exec(A), B) {
                let [Q, Z, D, G, F, I, Y, W] = B;
                return CCQ(IQ1(VCQ(G), it1(D), xN(Z, "day", 1, 31), {
                    hours: F,
                    minutes: I,
                    seconds: Y,
                    fractionalMilliseconds: W
                }))
            }
            if (B = WCQ.exec(A), B) {
                let [Q, Z, D, G, F, I, Y, W] = B;
                return IQ1(_i(xi(W)), it1(Z), xN(D.trimLeft(), "day", 1, 31), {
                    hours: G,
                    minutes: F,
                    seconds: I,
                    fractionalMilliseconds: Y
                })
            }
            throw new TypeError("Invalid RFC-7231 date-time value")
        }, "parseRfc7231DateTime"),
        XCQ = k2((A) => {
            if (A === null || A === void 0) return;
            let B;
            if (typeof A === "number") B = A;
            else if (typeof A === "string") B = et1(A);
            else if (typeof A === "object" && A.tag === 1) B = A.value;
            else throw new TypeError("Epoch timestamps must be expressed as floating point numbers or their string representation");
            if (Number.isNaN(B) || B === 1 / 0 || B === -1 / 0) throw new TypeError("Epoch timestamps must be valid, non-Infinite, non-NaN numerics");
            return new Date(Math.round(B * 1000))
        }, "parseEpochTimestamp"),
        IQ1 = k2((A, B, Q, Z) => {
            let D = B - 1;
            return zCQ(A, D, Q), new Date(Date.UTC(A, D, Q, xN(Z.hours, "hour", 0, 23), xN(Z.minutes, "minute", 0, 59), xN(Z.seconds, "seconds", 0, 60), UCQ(Z.fractionalMilliseconds)))
        }, "buildDate"),
        VCQ = k2((A) => {
            let B = new Date().getUTCFullYear(),
                Q = Math.floor(B / 100) * 100 + _i(xi(A));
            if (Q < B) return Q + 100;
            return Q
        }, "parseTwoDigitYear"),
        KCQ = 1576800000000,
        CCQ = k2((A) => {
            if (A.getTime() - new Date().getTime() > KCQ) return new Date(Date.UTC(A.getUTCFullYear() - 100, A.getUTCMonth(), A.getUTCDate(), A.getUTCHours(), A.getUTCMinutes(), A.getUTCSeconds(), A.getUTCMilliseconds()));
            return A
        }, "adjustRfc850Year"),
        it1 = k2((A) => {
            let B = Be1.indexOf(A);
            if (B < 0) throw new TypeError(`Invalid month: ${A}`);
            return B + 1
        }, "parseMonthByShortName"),
        HCQ = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31],
        zCQ = k2((A, B, Q) => {
            let Z = HCQ[B];
            if (B === 1 && ECQ(A)) Z = 29;
            if (Q > Z) throw new TypeError(`Invalid day for ${Be1[B]} in ${A}: ${Q}`)
        }, "validateDayOfMonth"),
        ECQ = k2((A) => {
            return A % 4 === 0 && (A % 100 !== 0 || A % 400 === 0)
        }, "isLeapYear"),
        xN = k2((A, B, Q, Z) => {
            let D = _zA(xi(A));
            if (D < Q || D > Z) throw new TypeError(`${B} must be between ${Q} and ${Z}, inclusive`);
            return D
        }, "parseDateValue"),
        UCQ = k2((A) => {
            if (A === null || A === void 0) return 0;
            return jzA("0." + A) * 1000
        }, "parseMilliseconds"),
        wCQ = k2((A) => {
            let B = A[0],
                Q = 1;
            if (B == "+") Q = 1;
            else if (B == "-") Q = -1;
            else throw new TypeError(`Offset direction, ${B}, must be "+" or "-"`);
            let Z = Number(A.substring(1, 3)),
                D = Number(A.substring(4, 6));
            return Q * (Z * 60 + D) * 60 * 1000
        }, "parseOffsetToMilliseconds"),
        xi = k2((A) => {
            let B = 0;
            while (B < A.length - 1 && A.charAt(B) === "0") B++;
            if (B === 0) return A;
            return A.slice(B)
        }, "stripLeadingZeroes"),
        $CQ = class A extends Error {
            static {
                k2(this, "ServiceException")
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
        vzA = k2((A, B = {}) => {
            Object.entries(B).filter(([, Z]) => Z !== void 0).forEach(([Z, D]) => {
                if (A[Z] == null || A[Z] === "") A[Z] = D
            });
            let Q = A.message || A.Message || "UnknownError";
            return A.message = Q, delete A.Message, A
        }, "decorateServiceException"),
        bzA = k2(({
            output: A,
            parsedBody: B,
            exceptionCtor: Q,
            errorCode: Z
        }) => {
            let D = NCQ(A),
                G = D.httpStatusCode ? D.httpStatusCode + "" : void 0,
                F = new Q({
                    name: B?.code || B?.Code || Z || G || "UnknownError",
                    $fault: "client",
                    $metadata: D
                });
            throw vzA(F, B)
        }, "throwDefaultError"),
        qCQ = k2((A) => {
            return ({
                output: B,
                parsedBody: Q,
                errorCode: Z
            }) => {
                bzA({
                    output: B,
                    parsedBody: Q,
                    exceptionCtor: A,
                    errorCode: Z
                })
            }
        }, "withBaseException"),
        NCQ = k2((A) => ({
            httpStatusCode: A.statusCode,
            requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
            extendedRequestId: A.headers["x-amz-id-2"],
            cfId: A.headers["x-amz-cf-id"]
        }), "deserializeMetadata"),
        LCQ = k2((A) => {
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
        RzA = !1,
        MCQ = k2((A) => {
            if (A && !RzA && parseInt(A.substring(1, A.indexOf("."))) < 16) RzA = !0
        }, "emitWarningIfUnsupportedVersion"),
        RCQ = k2((A) => {
            let B = [];
            for (let Q in nt1.AlgorithmId) {
                let Z = nt1.AlgorithmId[Q];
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
        OCQ = k2((A) => {
            let B = {};
            return A.checksumAlgorithms().forEach((Q) => {
                B[Q.algorithmId()] = Q.checksumConstructor()
            }), B
        }, "resolveChecksumRuntimeConfig"),
        TCQ = k2((A) => {
            return {
                setRetryStrategy(B) {
                    A.retryStrategy = B
                },
                retryStrategy() {
                    return A.retryStrategy
                }
            }
        }, "getRetryConfiguration"),
        PCQ = k2((A) => {
            let B = {};
            return B.retryStrategy = A.retryStrategy(), B
        }, "resolveRetryRuntimeConfig"),
        fzA = k2((A) => {
            return Object.assign(RCQ(A), TCQ(A))
        }, "getDefaultExtensionConfiguration"),
        SCQ = fzA,
        jCQ = k2((A) => {
            return Object.assign(OCQ(A), PCQ(A))
        }, "resolveDefaultRuntimeConfig"),
        yCQ = k2((A) => Array.isArray(A) ? A : [A], "getArrayIfSingleItem"),
        hzA = k2((A) => {
            for (let Q in A)
                if (A.hasOwnProperty(Q) && A[Q]["#text"] !== void 0) A[Q] = A[Q]["#text"];
                else if (typeof A[Q] === "object" && A[Q] !== null) A[Q] = hzA(A[Q]);
            return A
        }, "getValueFromTextNode"),
        kCQ = k2((A) => {
            return A != null
        }, "isSerializableHeaderValue"),
        vh = k2(function A(B) {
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
    vh.from = (A) => {
        if (A && typeof A === "object" && (A instanceof vh || ("deserializeJSON" in A))) return A;
        else if (typeof A === "string" || Object.getPrototypeOf(A) === String.prototype) return vh(String(A));
        return vh(JSON.stringify(A))
    };
    vh.fromObject = vh.from;
    var _CQ = class {
        static {
            k2(this, "NoOpLogger")
        }
        trace() {}
        debug() {}
        info() {}
        warn() {}
        error() {}
    };

    function Qe1(A, B, Q) {
        let Z, D, G;
        if (typeof B === "undefined" && typeof Q === "undefined") Z = {}, G = A;
        else if (Z = A, typeof B === "function") return D = B, G = Q, bCQ(Z, D, G);
        else G = B;
        for (let F of Object.keys(G)) {
            if (!Array.isArray(G[F])) {
                Z[F] = G[F];
                continue
            }
            gzA(Z, null, G, F)
        }
        return Z
    }
    k2(Qe1, "map");
    var xCQ = k2((A) => {
            let B = {};
            for (let [Q, Z] of Object.entries(A || {})) B[Q] = [, Z];
            return B
        }, "convertMap"),
        vCQ = k2((A, B) => {
            let Q = {};
            for (let Z in B) gzA(Q, A, B, Z);
            return Q
        }, "take"),
        bCQ = k2((A, B, Q) => {
            return Qe1(A, Object.entries(Q).reduce((Z, [D, G]) => {
                if (Array.isArray(G)) Z[D] = G;
                else if (typeof G === "function") Z[D] = [B, G()];
                else Z[D] = [B, G];
                return Z
            }, {}))
        }, "mapWithFilter"),
        gzA = k2((A, B, Q, Z) => {
            if (B !== null) {
                let F = Q[Z];
                if (typeof F === "function") F = [, F];
                let [I = fCQ, Y = hCQ, W = Z] = F;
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
        fCQ = k2((A) => A != null, "nonNullish"),
        hCQ = k2((A) => A, "pass");

    function uzA(A) {
        if (A.includes(",") || A.includes('"')) A = `"${A.replace(/"/g,"\\\"")}"`;
        return A
    }
    k2(uzA, "quoteHeader");
    var gCQ = k2((A) => {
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
        uCQ = k2((A) => A.toISOString().replace(".000Z", "Z"), "serializeDateTime"),
        ot1 = k2((A) => {
            if (A == null) return {};
            if (Array.isArray(A)) return A.filter((B) => B != null).map(ot1);
            if (typeof A === "object") {
                let B = {};
                for (let Q of Object.keys(A)) {
                    if (A[Q] == null) continue;
                    B[Q] = ot1(A[Q])
                }
                return B
            }
            return A
        }, "_json");

    function mzA(A, B, Q) {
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
    k2(mzA, "splitEvery");
    var mCQ = k2((A) => {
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