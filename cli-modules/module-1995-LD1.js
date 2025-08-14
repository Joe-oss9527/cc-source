var LD1 = E((t23, hKB) => {
    var {
        defineProperty: __1,
        getOwnPropertyDescriptor: ji6,
        getOwnPropertyNames: yi6
    } = Object, ki6 = Object.prototype.hasOwnProperty, v2 = (A, B) => __1(A, "name", {
        value: B,
        configurable: !0
    }), _i6 = (A, B) => {
        for (var Q in B) __1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, xi6 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of yi6(B))
                if (!ki6.call(A, D) && D !== Q) __1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = ji6(B, D)) || Z.enumerable
                })
        }
        return A
    }, vi6 = (A) => xi6(__1({}, "__esModule", {
        value: !0
    }), A), NKB = {};
    _i6(NKB, {
        Client: () => bi6,
        Command: () => MKB,
        LazyJsonString: () => gm,
        NoOpLogger: () => kn6,
        SENSITIVE_STRING: () => hi6,
        ServiceException: () => wn6,
        _json: () => bE0,
        collectBody: () => jE0.collectBody,
        convertMap: () => _n6,
        createAggregatedClient: () => gi6,
        dateToUtcString: () => jKB,
        decorateServiceException: () => yKB,
        emitWarningIfUnsupportedVersion: () => Ln6,
        expectBoolean: () => mi6,
        expectByte: () => vE0,
        expectFloat32: () => y_1,
        expectInt: () => ci6,
        expectInt32: () => _E0,
        expectLong: () => qD1,
        expectNonNull: () => pi6,
        expectNumber: () => $D1,
        expectObject: () => RKB,
        expectShort: () => xE0,
        expectString: () => ii6,
        expectUnion: () => ni6,
        extendedEncodeURIComponent: () => jE0.extendedEncodeURIComponent,
        getArrayIfSingleItem: () => jn6,
        getDefaultClientConfiguration: () => Pn6,
        getDefaultExtensionConfiguration: () => _KB,
        getValueFromTextNode: () => xKB,
        handleFloat: () => ri6,
        isSerializableHeaderValue: () => yn6,
        limitedParseDouble: () => gE0,
        limitedParseFloat: () => oi6,
        limitedParseFloat32: () => ti6,
        loadConfigsForDefaultMode: () => Nn6,
        logger: () => ND1,
        map: () => mE0,
        parseBoolean: () => ui6,
        parseEpochTimestamp: () => Jn6,
        parseRfc3339DateTime: () => Zn6,
        parseRfc3339DateTimeWithOffset: () => Gn6,
        parseRfc7231DateTime: () => Wn6,
        quoteHeader: () => bKB,
        resolveDefaultRuntimeConfig: () => Sn6,
        resolvedPath: () => jE0.resolvedPath,
        serializeDateTime: () => gn6,
        serializeFloat: () => hn6,
        splitEvery: () => fKB,
        splitHeader: () => un6,
        strictParseByte: () => SKB,
        strictParseDouble: () => hE0,
        strictParseFloat: () => ai6,
        strictParseFloat32: () => OKB,
        strictParseInt: () => ei6,
        strictParseInt32: () => An6,
        strictParseLong: () => PKB,
        strictParseShort: () => ee,
        take: () => xn6,
        throwDefaultError: () => kKB,
        withBaseException: () => $n6
    });
    hKB.exports = vi6(NKB);
    var LKB = Jw(),
        bi6 = class {
            constructor(A) {
                this.config = A, this.middlewareStack = LKB.constructStack()
            }
            static {
                v2(this, "Client")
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
        jE0 = T6(),
        kE0 = SE0(),
        MKB = class {
            constructor() {
                this.middlewareStack = LKB.constructStack()
            }
            static {
                v2(this, "Command")
            }
            static classBuilder() {
                return new fi6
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
                        [kE0.SMITHY_CONTEXT_KEY]: {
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
        fi6 = class {
            constructor() {
                this._init = () => {}, this._ep = {}, this._middlewareFn = () => [], this._commandName = "", this._clientName = "", this._additionalContext = {}, this._smithyContext = {}, this._inputFilterSensitiveLog = (A) => A, this._outputFilterSensitiveLog = (A) => A, this._serializer = null, this._deserializer = null
            }
            static {
                v2(this, "ClassBuilder")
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
                return B = class extends MKB {
                    constructor(...[Q]) {
                        super();
                        this.serialize = A._serializer, this.deserialize = A._deserializer, this.input = Q ?? {}, A._init(this)
                    }
                    static {
                        v2(this, "CommandRef")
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
        hi6 = "***SensitiveInformation***",
        gi6 = v2((A, B) => {
            for (let Q of Object.keys(A)) {
                let Z = A[Q],
                    D = v2(async function(F, I, Y) {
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
        ui6 = v2((A) => {
            switch (A) {
                case "true":
                    return !0;
                case "false":
                    return !1;
                default:
                    throw new Error(`Unable to parse boolean value "${A}"`)
            }
        }, "parseBoolean"),
        mi6 = v2((A) => {
            if (A === null || A === void 0) return;
            if (typeof A === "number") {
                if (A === 0 || A === 1) ND1.warn(k_1(`Expected boolean, got ${typeof A}: ${A}`));
                if (A === 0) return !1;
                if (A === 1) return !0
            }
            if (typeof A === "string") {
                let B = A.toLowerCase();
                if (B === "false" || B === "true") ND1.warn(k_1(`Expected boolean, got ${typeof A}: ${A}`));
                if (B === "false") return !1;
                if (B === "true") return !0
            }
            if (typeof A === "boolean") return A;
            throw new TypeError(`Expected boolean, got ${typeof A}: ${A}`)
        }, "expectBoolean"),
        $D1 = v2((A) => {
            if (A === null || A === void 0) return;
            if (typeof A === "string") {
                let B = parseFloat(A);
                if (!Number.isNaN(B)) {
                    if (String(B) !== String(A)) ND1.warn(k_1(`Expected number but observed string: ${A}`));
                    return B
                }
            }
            if (typeof A === "number") return A;
            throw new TypeError(`Expected number, got ${typeof A}: ${A}`)
        }, "expectNumber"),
        di6 = Math.ceil(340282346638528860000000000000000000000),
        y_1 = v2((A) => {
            let B = $D1(A);
            if (B !== void 0 && !Number.isNaN(B) && B !== 1 / 0 && B !== -1 / 0) {
                if (Math.abs(B) > di6) throw new TypeError(`Expected 32-bit float, got ${A}`)
            }
            return B
        }, "expectFloat32"),
        qD1 = v2((A) => {
            if (A === null || A === void 0) return;
            if (Number.isInteger(A) && !Number.isNaN(A)) return A;
            throw new TypeError(`Expected integer, got ${typeof A}: ${A}`)
        }, "expectLong"),
        ci6 = qD1,
        _E0 = v2((A) => fE0(A, 32), "expectInt32"),
        xE0 = v2((A) => fE0(A, 16), "expectShort"),
        vE0 = v2((A) => fE0(A, 8), "expectByte"),
        fE0 = v2((A, B) => {
            let Q = qD1(A);
            if (Q !== void 0 && li6(Q, B) !== Q) throw new TypeError(`Expected ${B}-bit integer, got ${A}`);
            return Q
        }, "expectSizedInt"),
        li6 = v2((A, B) => {
            switch (B) {
                case 32:
                    return Int32Array.of(A)[0];
                case 16:
                    return Int16Array.of(A)[0];
                case 8:
                    return Int8Array.of(A)[0]
            }
        }, "castInt"),
        pi6 = v2((A, B) => {
            if (A === null || A === void 0) {
                if (B) throw new TypeError(`Expected a non-null value for ${B}`);
                throw new TypeError("Expected a non-null value")
            }
            return A
        }, "expectNonNull"),
        RKB = v2((A) => {
            if (A === null || A === void 0) return;
            if (typeof A === "object" && !Array.isArray(A)) return A;
            let B = Array.isArray(A) ? "array" : typeof A;
            throw new TypeError(`Expected object, got ${B}: ${A}`)
        }, "expectObject"),
        ii6 = v2((A) => {
            if (A === null || A === void 0) return;
            if (typeof A === "string") return A;
            if (["boolean", "number", "bigint"].includes(typeof A)) return ND1.warn(k_1(`Expected string, got ${typeof A}: ${A}`)), String(A);
            throw new TypeError(`Expected string, got ${typeof A}: ${A}`)
        }, "expectString"),
        ni6 = v2((A) => {
            if (A === null || A === void 0) return;
            let B = RKB(A),
                Q = Object.entries(B).filter(([, Z]) => Z != null).map(([Z]) => Z);
            if (Q.length === 0) throw new TypeError("Unions must have exactly one non-null member. None were found.");
            if (Q.length > 1) throw new TypeError(`Unions must have exactly one non-null member. Keys ${Q} were not null.`);
            return B
        }, "expectUnion"),
        hE0 = v2((A) => {
            if (typeof A == "string") return $D1(B11(A));
            return $D1(A)
        }, "strictParseDouble"),
        ai6 = hE0,
        OKB = v2((A) => {
            if (typeof A == "string") return y_1(B11(A));
            return y_1(A)
        }, "strictParseFloat32"),
        si6 = /(-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?)|(-?Infinity)|(NaN)/g,
        B11 = v2((A) => {
            let B = A.match(si6);
            if (B === null || B[0].length !== A.length) throw new TypeError("Expected real number, got implicit NaN");
            return parseFloat(A)
        }, "parseNumber"),
        gE0 = v2((A) => {
            if (typeof A == "string") return TKB(A);
            return $D1(A)
        }, "limitedParseDouble"),
        ri6 = gE0,
        oi6 = gE0,
        ti6 = v2((A) => {
            if (typeof A == "string") return TKB(A);
            return y_1(A)
        }, "limitedParseFloat32"),
        TKB = v2((A) => {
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
        PKB = v2((A) => {
            if (typeof A === "string") return qD1(B11(A));
            return qD1(A)
        }, "strictParseLong"),
        ei6 = PKB,
        An6 = v2((A) => {
            if (typeof A === "string") return _E0(B11(A));
            return _E0(A)
        }, "strictParseInt32"),
        ee = v2((A) => {
            if (typeof A === "string") return xE0(B11(A));
            return xE0(A)
        }, "strictParseShort"),
        SKB = v2((A) => {
            if (typeof A === "string") return vE0(B11(A));
            return vE0(A)
        }, "strictParseByte"),
        k_1 = v2((A) => {
            return String(new TypeError(A).stack || A).split(`
`).slice(0, 5).filter((B) => !B.includes("stackTraceWarning")).join(`
`)
        }, "stackTraceWarning"),
        ND1 = {
            warn: console.warn
        },
        Bn6 = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
        uE0 = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    function jKB(A) {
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
        return `${Bn6[Z]}, ${Y} ${uE0[Q]} ${B} ${W}:${J}:${X} GMT`
    }
    v2(jKB, "dateToUtcString");
    var Qn6 = new RegExp(/^(\d{4})-(\d{2})-(\d{2})[tT](\d{2}):(\d{2}):(\d{2})(?:\.(\d+))?[zZ]$/),
        Zn6 = v2((A) => {
            if (A === null || A === void 0) return;
            if (typeof A !== "string") throw new TypeError("RFC-3339 date-times must be expressed as strings");
            let B = Qn6.exec(A);
            if (!B) throw new TypeError("Invalid RFC-3339 date-time value");
            let [Q, Z, D, G, F, I, Y, W] = B, J = ee(A11(Z)), X = xM(D, "month", 1, 12), V = xM(G, "day", 1, 31);
            return wD1(J, X, V, {
                hours: F,
                minutes: I,
                seconds: Y,
                fractionalMilliseconds: W
            })
        }, "parseRfc3339DateTime"),
        Dn6 = new RegExp(/^(\d{4})-(\d{2})-(\d{2})[tT](\d{2}):(\d{2}):(\d{2})(?:\.(\d+))?(([-+]\d{2}\:\d{2})|[zZ])$/),
        Gn6 = v2((A) => {
            if (A === null || A === void 0) return;
            if (typeof A !== "string") throw new TypeError("RFC-3339 date-times must be expressed as strings");
            let B = Dn6.exec(A);
            if (!B) throw new TypeError("Invalid RFC-3339 date-time value");
            let [Q, Z, D, G, F, I, Y, W, J] = B, X = ee(A11(Z)), V = xM(D, "month", 1, 12), K = xM(G, "day", 1, 31), C = wD1(X, V, K, {
                hours: F,
                minutes: I,
                seconds: Y,
                fractionalMilliseconds: W
            });
            if (J.toUpperCase() != "Z") C.setTime(C.getTime() - Un6(J));
            return C
        }, "parseRfc3339DateTimeWithOffset"),
        Fn6 = new RegExp(/^(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun), (\d{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{4}) (\d{1,2}):(\d{2}):(\d{2})(?:\.(\d+))? GMT$/),
        In6 = new RegExp(/^(?:Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), (\d{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-(\d{2}) (\d{1,2}):(\d{2}):(\d{2})(?:\.(\d+))? GMT$/),
        Yn6 = new RegExp(/^(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ( [1-9]|\d{2}) (\d{1,2}):(\d{2}):(\d{2})(?:\.(\d+))? (\d{4})$/),
        Wn6 = v2((A) => {
            if (A === null || A === void 0) return;
            if (typeof A !== "string") throw new TypeError("RFC-7231 date-times must be expressed as strings");
            let B = Fn6.exec(A);
            if (B) {
                let [Q, Z, D, G, F, I, Y, W] = B;
                return wD1(ee(A11(G)), yE0(D), xM(Z, "day", 1, 31), {
                    hours: F,
                    minutes: I,
                    seconds: Y,
                    fractionalMilliseconds: W
                })
            }
            if (B = In6.exec(A), B) {
                let [Q, Z, D, G, F, I, Y, W] = B;
                return Kn6(wD1(Xn6(G), yE0(D), xM(Z, "day", 1, 31), {
                    hours: F,
                    minutes: I,
                    seconds: Y,
                    fractionalMilliseconds: W
                }))
            }
            if (B = Yn6.exec(A), B) {
                let [Q, Z, D, G, F, I, Y, W] = B;
                return wD1(ee(A11(W)), yE0(Z), xM(D.trimLeft(), "day", 1, 31), {
                    hours: G,
                    minutes: F,
                    seconds: I,
                    fractionalMilliseconds: Y
                })
            }
            throw new TypeError("Invalid RFC-7231 date-time value")
        }, "parseRfc7231DateTime"),
        Jn6 = v2((A) => {
            if (A === null || A === void 0) return;
            let B;
            if (typeof A === "number") B = A;
            else if (typeof A === "string") B = hE0(A);
            else if (typeof A === "object" && A.tag === 1) B = A.value;
            else throw new TypeError("Epoch timestamps must be expressed as floating point numbers or their string representation");
            if (Number.isNaN(B) || B === 1 / 0 || B === -1 / 0) throw new TypeError("Epoch timestamps must be valid, non-Infinite, non-NaN numerics");
            return new Date(Math.round(B * 1000))
        }, "parseEpochTimestamp"),
        wD1 = v2((A, B, Q, Z) => {
            let D = B - 1;
            return Hn6(A, D, Q), new Date(Date.UTC(A, D, Q, xM(Z.hours, "hour", 0, 23), xM(Z.minutes, "minute", 0, 59), xM(Z.seconds, "seconds", 0, 60), En6(Z.fractionalMilliseconds)))
        }, "buildDate"),
        Xn6 = v2((A) => {
            let B = new Date().getUTCFullYear(),
                Q = Math.floor(B / 100) * 100 + ee(A11(A));
            if (Q < B) return Q + 100;
            return Q
        }, "parseTwoDigitYear"),
        Vn6 = 1576800000000,
        Kn6 = v2((A) => {
            if (A.getTime() - new Date().getTime() > Vn6) return new Date(Date.UTC(A.getUTCFullYear() - 100, A.getUTCMonth(), A.getUTCDate(), A.getUTCHours(), A.getUTCMinutes(), A.getUTCSeconds(), A.getUTCMilliseconds()));
            return A
        }, "adjustRfc850Year"),
        yE0 = v2((A) => {
            let B = uE0.indexOf(A);
            if (B < 0) throw new TypeError(`Invalid month: ${A}`);
            return B + 1
        }, "parseMonthByShortName"),
        Cn6 = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31],
        Hn6 = v2((A, B, Q) => {
            let Z = Cn6[B];
            if (B === 1 && zn6(A)) Z = 29;
            if (Q > Z) throw new TypeError(`Invalid day for ${uE0[B]} in ${A}: ${Q}`)
        }, "validateDayOfMonth"),
        zn6 = v2((A) => {
            return A % 4 === 0 && (A % 100 !== 0 || A % 400 === 0)
        }, "isLeapYear"),
        xM = v2((A, B, Q, Z) => {
            let D = SKB(A11(A));
            if (D < Q || D > Z) throw new TypeError(`${B} must be between ${Q} and ${Z}, inclusive`);
            return D
        }, "parseDateValue"),
        En6 = v2((A) => {
            if (A === null || A === void 0) return 0;
            return OKB("0." + A) * 1000
        }, "parseMilliseconds"),
        Un6 = v2((A) => {
            let B = A[0],
                Q = 1;
            if (B == "+") Q = 1;
            else if (B == "-") Q = -1;
            else throw new TypeError(`Offset direction, ${B}, must be "+" or "-"`);
            let Z = Number(A.substring(1, 3)),
                D = Number(A.substring(4, 6));
            return Q * (Z * 60 + D) * 60 * 1000
        }, "parseOffsetToMilliseconds"),
        A11 = v2((A) => {
            let B = 0;
            while (B < A.length - 1 && A.charAt(B) === "0") B++;
            if (B === 0) return A;
            return A.slice(B)
        }, "stripLeadingZeroes"),
        wn6 = class A extends Error {
            static {
                v2(this, "ServiceException")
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
        yKB = v2((A, B = {}) => {
            Object.entries(B).filter(([, Z]) => Z !== void 0).forEach(([Z, D]) => {
                if (A[Z] == null || A[Z] === "") A[Z] = D
            });
            let Q = A.message || A.Message || "UnknownError";
            return A.message = Q, delete A.Message, A
        }, "decorateServiceException"),
        kKB = v2(({
            output: A,
            parsedBody: B,
            exceptionCtor: Q,
            errorCode: Z
        }) => {
            let D = qn6(A),
                G = D.httpStatusCode ? D.httpStatusCode + "" : void 0,
                F = new Q({
                    name: B?.code || B?.Code || Z || G || "UnknownError",
                    $fault: "client",
                    $metadata: D
                });
            throw yKB(F, B)
        }, "throwDefaultError"),
        $n6 = v2((A) => {
            return ({
                output: B,
                parsedBody: Q,
                errorCode: Z
            }) => {
                kKB({
                    output: B,
                    parsedBody: Q,
                    exceptionCtor: A,
                    errorCode: Z
                })
            }
        }, "withBaseException"),
        qn6 = v2((A) => ({
            httpStatusCode: A.statusCode,
            requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
            extendedRequestId: A.headers["x-amz-id-2"],
            cfId: A.headers["x-amz-cf-id"]
        }), "deserializeMetadata"),
        Nn6 = v2((A) => {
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
        qKB = !1,
        Ln6 = v2((A) => {
            if (A && !qKB && parseInt(A.substring(1, A.indexOf("."))) < 16) qKB = !0
        }, "emitWarningIfUnsupportedVersion"),
        Mn6 = v2((A) => {
            let B = [];
            for (let Q in kE0.AlgorithmId) {
                let Z = kE0.AlgorithmId[Q];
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
        Rn6 = v2((A) => {
            let B = {};
            return A.checksumAlgorithms().forEach((Q) => {
                B[Q.algorithmId()] = Q.checksumConstructor()
            }), B
        }, "resolveChecksumRuntimeConfig"),
        On6 = v2((A) => {
            return {
                setRetryStrategy(B) {
                    A.retryStrategy = B
                },
                retryStrategy() {
                    return A.retryStrategy
                }
            }
        }, "getRetryConfiguration"),
        Tn6 = v2((A) => {
            let B = {};
            return B.retryStrategy = A.retryStrategy(), B
        }, "resolveRetryRuntimeConfig"),
        _KB = v2((A) => {
            return Object.assign(Mn6(A), On6(A))
        }, "getDefaultExtensionConfiguration"),
        Pn6 = _KB,
        Sn6 = v2((A) => {
            return Object.assign(Rn6(A), Tn6(A))
        }, "resolveDefaultRuntimeConfig"),
        jn6 = v2((A) => Array.isArray(A) ? A : [A], "getArrayIfSingleItem"),
        xKB = v2((A) => {
            for (let Q in A)
                if (A.hasOwnProperty(Q) && A[Q]["#text"] !== void 0) A[Q] = A[Q]["#text"];
                else if (typeof A[Q] === "object" && A[Q] !== null) A[Q] = xKB(A[Q]);
            return A
        }, "getValueFromTextNode"),
        yn6 = v2((A) => {
            return A != null
        }, "isSerializableHeaderValue"),
        gm = v2(function A(B) {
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
    gm.from = (A) => {
        if (A && typeof A === "object" && (A instanceof gm || ("deserializeJSON" in A))) return A;
        else if (typeof A === "string" || Object.getPrototypeOf(A) === String.prototype) return gm(String(A));
        return gm(JSON.stringify(A))
    };
    gm.fromObject = gm.from;
    var kn6 = class {
        static {
            v2(this, "NoOpLogger")
        }
        trace() {}
        debug() {}
        info() {}
        warn() {}
        error() {}
    };

    function mE0(A, B, Q) {
        let Z, D, G;
        if (typeof B === "undefined" && typeof Q === "undefined") Z = {}, G = A;
        else if (Z = A, typeof B === "function") return D = B, G = Q, vn6(Z, D, G);
        else G = B;
        for (let F of Object.keys(G)) {
            if (!Array.isArray(G[F])) {
                Z[F] = G[F];
                continue
            }
            vKB(Z, null, G, F)
        }
        return Z
    }
    v2(mE0, "map");
    var _n6 = v2((A) => {
            let B = {};
            for (let [Q, Z] of Object.entries(A || {})) B[Q] = [, Z];
            return B
        }, "convertMap"),
        xn6 = v2((A, B) => {
            let Q = {};
            for (let Z in B) vKB(Q, A, B, Z);
            return Q
        }, "take"),
        vn6 = v2((A, B, Q) => {
            return mE0(A, Object.entries(Q).reduce((Z, [D, G]) => {
                if (Array.isArray(G)) Z[D] = G;
                else if (typeof G === "function") Z[D] = [B, G()];
                else Z[D] = [B, G];
                return Z
            }, {}))
        }, "mapWithFilter"),
        vKB = v2((A, B, Q, Z) => {
            if (B !== null) {
                let F = Q[Z];
                if (typeof F === "function") F = [, F];
                let [I = bn6, Y = fn6, W = Z] = F;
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
        bn6 = v2((A) => A != null, "nonNullish"),
        fn6 = v2((A) => A, "pass");

    function bKB(A) {
        if (A.includes(",") || A.includes('"')) A = `"${A.replace(/"/g,"\\\"")}"`;
        return A
    }
    v2(bKB, "quoteHeader");
    var hn6 = v2((A) => {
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
        gn6 = v2((A) => A.toISOString().replace(".000Z", "Z"), "serializeDateTime"),
        bE0 = v2((A) => {
            if (A == null) return {};
            if (Array.isArray(A)) return A.filter((B) => B != null).map(bE0);
            if (typeof A === "object") {
                let B = {};
                for (let Q of Object.keys(A)) {
                    if (A[Q] == null) continue;
                    B[Q] = bE0(A[Q])
                }
                return B
            }
            return A
        }, "_json");

    function fKB(A, B, Q) {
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
    v2(fKB, "splitEvery");
    var un6 = v2((A) => {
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