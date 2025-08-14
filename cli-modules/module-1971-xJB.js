var xJB = E((X23, _JB) => {
    var {
        defineProperty: F_1,
        getOwnPropertyDescriptor: Sd6,
        getOwnPropertyNames: jd6
    } = Object, yd6 = Object.prototype.hasOwnProperty, x2 = (A, B) => F_1(A, "name", {
        value: B,
        configurable: !0
    }), kd6 = (A, B) => {
        for (var Q in B) F_1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, _d6 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of jd6(B))
                if (!yd6.call(A, D) && D !== Q) F_1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Sd6(B, D)) || Z.enumerable
                })
        }
        return A
    }, xd6 = (A) => _d6(F_1({}, "__esModule", {
        value: !0
    }), A), VJB = {};
    kd6(VJB, {
        Client: () => bd6,
        Command: () => EJB,
        LazyJsonString: () => kc6,
        NoOpLogger: () => vd6,
        SENSITIVE_STRING: () => gd6,
        ServiceException: () => $c6,
        StringWrapper: () => zD1,
        _json: () => JE0,
        collectBody: () => fd6,
        convertMap: () => _c6,
        createAggregatedClient: () => ud6,
        dateToUtcString: () => MJB,
        decorateServiceException: () => OJB,
        emitWarningIfUnsupportedVersion: () => Mc6,
        expectBoolean: () => dd6,
        expectByte: () => WE0,
        expectFloat32: () => Z_1,
        expectInt: () => ld6,
        expectInt32: () => IE0,
        expectLong: () => CD1,
        expectNonNull: () => id6,
        expectNumber: () => KD1,
        expectObject: () => wJB,
        expectShort: () => YE0,
        expectString: () => nd6,
        expectUnion: () => ad6,
        extendedEncodeURIComponent: () => G_1,
        getArrayIfSingleItem: () => yc6,
        getDefaultClientConfiguration: () => Sc6,
        getDefaultExtensionConfiguration: () => PJB,
        getValueFromTextNode: () => SJB,
        handleFloat: () => od6,
        limitedParseDouble: () => KE0,
        limitedParseFloat: () => td6,
        limitedParseFloat32: () => ed6,
        loadConfigsForDefaultMode: () => Lc6,
        logger: () => HD1,
        map: () => HE0,
        parseBoolean: () => md6,
        parseEpochTimestamp: () => Xc6,
        parseRfc3339DateTime: () => Dc6,
        parseRfc3339DateTimeWithOffset: () => Fc6,
        parseRfc7231DateTime: () => Jc6,
        resolveDefaultRuntimeConfig: () => jc6,
        resolvedPath: () => hc6,
        serializeFloat: () => gc6,
        splitEvery: () => kJB,
        strictParseByte: () => LJB,
        strictParseDouble: () => VE0,
        strictParseFloat: () => sd6,
        strictParseFloat32: () => $JB,
        strictParseInt: () => Ac6,
        strictParseInt32: () => Bc6,
        strictParseLong: () => NJB,
        strictParseShort: () => ie,
        take: () => xc6,
        throwDefaultError: () => TJB,
        withBaseException: () => qc6
    });
    _JB.exports = xd6(VJB);
    var KJB = class A {
        trace() {}
        debug() {}
        info() {}
        warn() {}
        error() {}
    };
    x2(KJB, "NoOpLogger");
    var vd6 = KJB,
        CJB = HWB(),
        HJB = class A {
            constructor(B) {
                this.middlewareStack = CJB.constructStack(), this.config = B
            }
            send(B, Q, Z) {
                let D = typeof Q !== "function" ? Q : void 0,
                    G = typeof Q === "function" ? Q : Z,
                    F = B.resolveMiddleware(this.middlewareStack, this.config, D);
                if (G) F(B).then((I) => G(null, I.output), (I) => G(I)).catch(() => {});
                else return F(B).then((I) => I.output)
            }
            destroy() {
                if (this.config.requestHandler.destroy) this.config.requestHandler.destroy()
            }
        };
    x2(HJB, "Client");
    var bd6 = HJB,
        DE0 = JJB(),
        fd6 = x2(async (A = new Uint8Array, B) => {
            if (A instanceof Uint8Array) return DE0.Uint8ArrayBlobAdapter.mutate(A);
            if (!A) return DE0.Uint8ArrayBlobAdapter.mutate(new Uint8Array);
            let Q = B.streamCollector(A);
            return DE0.Uint8ArrayBlobAdapter.mutate(await Q)
        }, "collectBody"),
        FE0 = wz0(),
        zJB = class A {
            constructor() {
                this.middlewareStack = CJB.constructStack()
            }
            static classBuilder() {
                return new hd6
            }
            resolveMiddlewareWithContext(B, Q, Z, {
                middlewareFn: D,
                clientName: G,
                commandName: F,
                inputFilterSensitiveLog: I,
                outputFilterSensitiveLog: Y,
                smithyContext: W,
                additionalContext: J,
                CommandCtor: X
            }) {
                for (let z of D.bind(this)(X, B, Q, Z)) this.middlewareStack.use(z);
                let V = B.concat(this.middlewareStack),
                    {
                        logger: K
                    } = Q,
                    C = {
                        logger: K,
                        clientName: G,
                        commandName: F,
                        inputFilterSensitiveLog: I,
                        outputFilterSensitiveLog: Y,
                        [FE0.SMITHY_CONTEXT_KEY]: {
                            ...W
                        },
                        ...J
                    },
                    {
                        requestHandler: H
                    } = Q;
                return V.resolve((z) => H.handle(z.request, Z || {}), C)
            }
        };
    x2(zJB, "Command");
    var EJB = zJB,
        UJB = class A {
            constructor() {
                this._init = () => {}, this._ep = {}, this._middlewareFn = () => [], this._commandName = "", this._clientName = "", this._additionalContext = {}, this._smithyContext = {}, this._inputFilterSensitiveLog = (B) => B, this._outputFilterSensitiveLog = (B) => B, this._serializer = null, this._deserializer = null
            }
            init(B) {
                this._init = B
            }
            ep(B) {
                return this._ep = B, this
            }
            m(B) {
                return this._middlewareFn = B, this
            }
            s(B, Q, Z = {}) {
                return this._smithyContext = {
                    service: B,
                    operation: Q,
                    ...Z
                }, this
            }
            c(B = {}) {
                return this._additionalContext = B, this
            }
            n(B, Q) {
                return this._clientName = B, this._commandName = Q, this
            }
            f(B = (Z) => Z, Q = (Z) => Z) {
                return this._inputFilterSensitiveLog = B, this._outputFilterSensitiveLog = Q, this
            }
            ser(B) {
                return this._serializer = B, this
            }
            de(B) {
                return this._deserializer = B, this
            }
            build() {
                var B;
                let Q = this,
                    Z;
                return Z = (B = class extends EJB {
                    constructor(...[D]) {
                        super();
                        this.serialize = Q._serializer, this.deserialize = Q._deserializer, this.input = D ?? {}, Q._init(this)
                    }
                    static getEndpointParameterInstructions() {
                        return Q._ep
                    }
                    resolveMiddleware(D, G, F) {
                        return this.resolveMiddlewareWithContext(D, G, F, {
                            CommandCtor: Z,
                            middlewareFn: Q._middlewareFn,
                            clientName: Q._clientName,
                            commandName: Q._commandName,
                            inputFilterSensitiveLog: Q._inputFilterSensitiveLog,
                            outputFilterSensitiveLog: Q._outputFilterSensitiveLog,
                            smithyContext: Q._smithyContext,
                            additionalContext: Q._additionalContext
                        })
                    }
                }, x2(B, "CommandRef"), B)
            }
        };
    x2(UJB, "ClassBuilder");
    var hd6 = UJB,
        gd6 = "***SensitiveInformation***",
        ud6 = x2((A, B) => {
            for (let Q of Object.keys(A)) {
                let Z = A[Q],
                    D = x2(async function(F, I, Y) {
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
        md6 = x2((A) => {
            switch (A) {
                case "true":
                    return !0;
                case "false":
                    return !1;
                default:
                    throw new Error(`Unable to parse boolean value "${A}"`)
            }
        }, "parseBoolean"),
        dd6 = x2((A) => {
            if (A === null || A === void 0) return;
            if (typeof A === "number") {
                if (A === 0 || A === 1) HD1.warn(D_1(`Expected boolean, got ${typeof A}: ${A}`));
                if (A === 0) return !1;
                if (A === 1) return !0
            }
            if (typeof A === "string") {
                let B = A.toLowerCase();
                if (B === "false" || B === "true") HD1.warn(D_1(`Expected boolean, got ${typeof A}: ${A}`));
                if (B === "false") return !1;
                if (B === "true") return !0
            }
            if (typeof A === "boolean") return A;
            throw new TypeError(`Expected boolean, got ${typeof A}: ${A}`)
        }, "expectBoolean"),
        KD1 = x2((A) => {
            if (A === null || A === void 0) return;
            if (typeof A === "string") {
                let B = parseFloat(A);
                if (!Number.isNaN(B)) {
                    if (String(B) !== String(A)) HD1.warn(D_1(`Expected number but observed string: ${A}`));
                    return B
                }
            }
            if (typeof A === "number") return A;
            throw new TypeError(`Expected number, got ${typeof A}: ${A}`)
        }, "expectNumber"),
        cd6 = Math.ceil(340282346638528860000000000000000000000),
        Z_1 = x2((A) => {
            let B = KD1(A);
            if (B !== void 0 && !Number.isNaN(B) && B !== 1 / 0 && B !== -1 / 0) {
                if (Math.abs(B) > cd6) throw new TypeError(`Expected 32-bit float, got ${A}`)
            }
            return B
        }, "expectFloat32"),
        CD1 = x2((A) => {
            if (A === null || A === void 0) return;
            if (Number.isInteger(A) && !Number.isNaN(A)) return A;
            throw new TypeError(`Expected integer, got ${typeof A}: ${A}`)
        }, "expectLong"),
        ld6 = CD1,
        IE0 = x2((A) => XE0(A, 32), "expectInt32"),
        YE0 = x2((A) => XE0(A, 16), "expectShort"),
        WE0 = x2((A) => XE0(A, 8), "expectByte"),
        XE0 = x2((A, B) => {
            let Q = CD1(A);
            if (Q !== void 0 && pd6(Q, B) !== Q) throw new TypeError(`Expected ${B}-bit integer, got ${A}`);
            return Q
        }, "expectSizedInt"),
        pd6 = x2((A, B) => {
            switch (B) {
                case 32:
                    return Int32Array.of(A)[0];
                case 16:
                    return Int16Array.of(A)[0];
                case 8:
                    return Int8Array.of(A)[0]
            }
        }, "castInt"),
        id6 = x2((A, B) => {
            if (A === null || A === void 0) {
                if (B) throw new TypeError(`Expected a non-null value for ${B}`);
                throw new TypeError("Expected a non-null value")
            }
            return A
        }, "expectNonNull"),
        wJB = x2((A) => {
            if (A === null || A === void 0) return;
            if (typeof A === "object" && !Array.isArray(A)) return A;
            let B = Array.isArray(A) ? "array" : typeof A;
            throw new TypeError(`Expected object, got ${B}: ${A}`)
        }, "expectObject"),
        nd6 = x2((A) => {
            if (A === null || A === void 0) return;
            if (typeof A === "string") return A;
            if (["boolean", "number", "bigint"].includes(typeof A)) return HD1.warn(D_1(`Expected string, got ${typeof A}: ${A}`)), String(A);
            throw new TypeError(`Expected string, got ${typeof A}: ${A}`)
        }, "expectString"),
        ad6 = x2((A) => {
            if (A === null || A === void 0) return;
            let B = wJB(A),
                Q = Object.entries(B).filter(([, Z]) => Z != null).map(([Z]) => Z);
            if (Q.length === 0) throw new TypeError("Unions must have exactly one non-null member. None were found.");
            if (Q.length > 1) throw new TypeError(`Unions must have exactly one non-null member. Keys ${Q} were not null.`);
            return B
        }, "expectUnion"),
        VE0 = x2((A) => {
            if (typeof A == "string") return KD1(ae(A));
            return KD1(A)
        }, "strictParseDouble"),
        sd6 = VE0,
        $JB = x2((A) => {
            if (typeof A == "string") return Z_1(ae(A));
            return Z_1(A)
        }, "strictParseFloat32"),
        rd6 = /(-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?)|(-?Infinity)|(NaN)/g,
        ae = x2((A) => {
            let B = A.match(rd6);
            if (B === null || B[0].length !== A.length) throw new TypeError("Expected real number, got implicit NaN");
            return parseFloat(A)
        }, "parseNumber"),
        KE0 = x2((A) => {
            if (typeof A == "string") return qJB(A);
            return KD1(A)
        }, "limitedParseDouble"),
        od6 = KE0,
        td6 = KE0,
        ed6 = x2((A) => {
            if (typeof A == "string") return qJB(A);
            return Z_1(A)
        }, "limitedParseFloat32"),
        qJB = x2((A) => {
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
        NJB = x2((A) => {
            if (typeof A === "string") return CD1(ae(A));
            return CD1(A)
        }, "strictParseLong"),
        Ac6 = NJB,
        Bc6 = x2((A) => {
            if (typeof A === "string") return IE0(ae(A));
            return IE0(A)
        }, "strictParseInt32"),
        ie = x2((A) => {
            if (typeof A === "string") return YE0(ae(A));
            return YE0(A)
        }, "strictParseShort"),
        LJB = x2((A) => {
            if (typeof A === "string") return WE0(ae(A));
            return WE0(A)
        }, "strictParseByte"),
        D_1 = x2((A) => {
            return String(new TypeError(A).stack || A).split(`
`).slice(0, 5).filter((B) => !B.includes("stackTraceWarning")).join(`
`)
        }, "stackTraceWarning"),
        HD1 = {
            warn: console.warn
        },
        Qc6 = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
        CE0 = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    function MJB(A) {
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
        return `${Qc6[Z]}, ${Y} ${CE0[Q]} ${B} ${W}:${J}:${X} GMT`
    }
    x2(MJB, "dateToUtcString");
    var Zc6 = new RegExp(/^(\d{4})-(\d{2})-(\d{2})[tT](\d{2}):(\d{2}):(\d{2})(?:\.(\d+))?[zZ]$/),
        Dc6 = x2((A) => {
            if (A === null || A === void 0) return;
            if (typeof A !== "string") throw new TypeError("RFC-3339 date-times must be expressed as strings");
            let B = Zc6.exec(A);
            if (!B) throw new TypeError("Invalid RFC-3339 date-time value");
            let [Q, Z, D, G, F, I, Y, W] = B, J = ie(ne(Z)), X = _M(D, "month", 1, 12), V = _M(G, "day", 1, 31);
            return VD1(J, X, V, {
                hours: F,
                minutes: I,
                seconds: Y,
                fractionalMilliseconds: W
            })
        }, "parseRfc3339DateTime"),
        Gc6 = new RegExp(/^(\d{4})-(\d{2})-(\d{2})[tT](\d{2}):(\d{2}):(\d{2})(?:\.(\d+))?(([-+]\d{2}\:\d{2})|[zZ])$/),
        Fc6 = x2((A) => {
            if (A === null || A === void 0) return;
            if (typeof A !== "string") throw new TypeError("RFC-3339 date-times must be expressed as strings");
            let B = Gc6.exec(A);
            if (!B) throw new TypeError("Invalid RFC-3339 date-time value");
            let [Q, Z, D, G, F, I, Y, W, J] = B, X = ie(ne(Z)), V = _M(D, "month", 1, 12), K = _M(G, "day", 1, 31), C = VD1(X, V, K, {
                hours: F,
                minutes: I,
                seconds: Y,
                fractionalMilliseconds: W
            });
            if (J.toUpperCase() != "Z") C.setTime(C.getTime() - wc6(J));
            return C
        }, "parseRfc3339DateTimeWithOffset"),
        Ic6 = new RegExp(/^(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun), (\d{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{4}) (\d{1,2}):(\d{2}):(\d{2})(?:\.(\d+))? GMT$/),
        Yc6 = new RegExp(/^(?:Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), (\d{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-(\d{2}) (\d{1,2}):(\d{2}):(\d{2})(?:\.(\d+))? GMT$/),
        Wc6 = new RegExp(/^(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ( [1-9]|\d{2}) (\d{1,2}):(\d{2}):(\d{2})(?:\.(\d+))? (\d{4})$/),
        Jc6 = x2((A) => {
            if (A === null || A === void 0) return;
            if (typeof A !== "string") throw new TypeError("RFC-7231 date-times must be expressed as strings");
            let B = Ic6.exec(A);
            if (B) {
                let [Q, Z, D, G, F, I, Y, W] = B;
                return VD1(ie(ne(G)), GE0(D), _M(Z, "day", 1, 31), {
                    hours: F,
                    minutes: I,
                    seconds: Y,
                    fractionalMilliseconds: W
                })
            }
            if (B = Yc6.exec(A), B) {
                let [Q, Z, D, G, F, I, Y, W] = B;
                return Cc6(VD1(Vc6(G), GE0(D), _M(Z, "day", 1, 31), {
                    hours: F,
                    minutes: I,
                    seconds: Y,
                    fractionalMilliseconds: W
                }))
            }
            if (B = Wc6.exec(A), B) {
                let [Q, Z, D, G, F, I, Y, W] = B;
                return VD1(ie(ne(W)), GE0(Z), _M(D.trimLeft(), "day", 1, 31), {
                    hours: G,
                    minutes: F,
                    seconds: I,
                    fractionalMilliseconds: Y
                })
            }
            throw new TypeError("Invalid RFC-7231 date-time value")
        }, "parseRfc7231DateTime"),
        Xc6 = x2((A) => {
            if (A === null || A === void 0) return;
            let B;
            if (typeof A === "number") B = A;
            else if (typeof A === "string") B = VE0(A);
            else throw new TypeError("Epoch timestamps must be expressed as floating point numbers or their string representation");
            if (Number.isNaN(B) || B === 1 / 0 || B === -1 / 0) throw new TypeError("Epoch timestamps must be valid, non-Infinite, non-NaN numerics");
            return new Date(Math.round(B * 1000))
        }, "parseEpochTimestamp"),
        VD1 = x2((A, B, Q, Z) => {
            let D = B - 1;
            return zc6(A, D, Q), new Date(Date.UTC(A, D, Q, _M(Z.hours, "hour", 0, 23), _M(Z.minutes, "minute", 0, 59), _M(Z.seconds, "seconds", 0, 60), Uc6(Z.fractionalMilliseconds)))
        }, "buildDate"),
        Vc6 = x2((A) => {
            let B = new Date().getUTCFullYear(),
                Q = Math.floor(B / 100) * 100 + ie(ne(A));
            if (Q < B) return Q + 100;
            return Q
        }, "parseTwoDigitYear"),
        Kc6 = 1576800000000,
        Cc6 = x2((A) => {
            if (A.getTime() - new Date().getTime() > Kc6) return new Date(Date.UTC(A.getUTCFullYear() - 100, A.getUTCMonth(), A.getUTCDate(), A.getUTCHours(), A.getUTCMinutes(), A.getUTCSeconds(), A.getUTCMilliseconds()));
            return A
        }, "adjustRfc850Year"),
        GE0 = x2((A) => {
            let B = CE0.indexOf(A);
            if (B < 0) throw new TypeError(`Invalid month: ${A}`);
            return B + 1
        }, "parseMonthByShortName"),
        Hc6 = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31],
        zc6 = x2((A, B, Q) => {
            let Z = Hc6[B];
            if (B === 1 && Ec6(A)) Z = 29;
            if (Q > Z) throw new TypeError(`Invalid day for ${CE0[B]} in ${A}: ${Q}`)
        }, "validateDayOfMonth"),
        Ec6 = x2((A) => {
            return A % 4 === 0 && (A % 100 !== 0 || A % 400 === 0)
        }, "isLeapYear"),
        _M = x2((A, B, Q, Z) => {
            let D = LJB(ne(A));
            if (D < Q || D > Z) throw new TypeError(`${B} must be between ${Q} and ${Z}, inclusive`);
            return D
        }, "parseDateValue"),
        Uc6 = x2((A) => {
            if (A === null || A === void 0) return 0;
            return $JB("0." + A) * 1000
        }, "parseMilliseconds"),
        wc6 = x2((A) => {
            let B = A[0],
                Q = 1;
            if (B == "+") Q = 1;
            else if (B == "-") Q = -1;
            else throw new TypeError(`Offset direction, ${B}, must be "+" or "-"`);
            let Z = Number(A.substring(1, 3)),
                D = Number(A.substring(4, 6));
            return Q * (Z * 60 + D) * 60 * 1000
        }, "parseOffsetToMilliseconds"),
        ne = x2((A) => {
            let B = 0;
            while (B < A.length - 1 && A.charAt(B) === "0") B++;
            if (B === 0) return A;
            return A.slice(B)
        }, "stripLeadingZeroes"),
        RJB = class A extends Error {
            constructor(B) {
                super(B.message);
                Object.setPrototypeOf(this, A.prototype), this.name = B.name, this.$fault = B.$fault, this.$metadata = B.$metadata
            }
        };
    x2(RJB, "ServiceException");
    var $c6 = RJB,
        OJB = x2((A, B = {}) => {
            Object.entries(B).filter(([, Z]) => Z !== void 0).forEach(([Z, D]) => {
                if (A[Z] == null || A[Z] === "") A[Z] = D
            });
            let Q = A.message || A.Message || "UnknownError";
            return A.message = Q, delete A.Message, A
        }, "decorateServiceException"),
        TJB = x2(({
            output: A,
            parsedBody: B,
            exceptionCtor: Q,
            errorCode: Z
        }) => {
            let D = Nc6(A),
                G = D.httpStatusCode ? D.httpStatusCode + "" : void 0,
                F = new Q({
                    name: (B == null ? void 0 : B.code) || (B == null ? void 0 : B.Code) || Z || G || "UnknownError",
                    $fault: "client",
                    $metadata: D
                });
            throw OJB(F, B)
        }, "throwDefaultError"),
        qc6 = x2((A) => {
            return ({
                output: B,
                parsedBody: Q,
                errorCode: Z
            }) => {
                TJB({
                    output: B,
                    parsedBody: Q,
                    exceptionCtor: A,
                    errorCode: Z
                })
            }
        }, "withBaseException"),
        Nc6 = x2((A) => ({
            httpStatusCode: A.statusCode,
            requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
            extendedRequestId: A.headers["x-amz-id-2"],
            cfId: A.headers["x-amz-cf-id"]
        }), "deserializeMetadata"),
        Lc6 = x2((A) => {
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
        XJB = !1,
        Mc6 = x2((A) => {
            if (A && !XJB && parseInt(A.substring(1, A.indexOf("."))) < 14) XJB = !0
        }, "emitWarningIfUnsupportedVersion"),
        Rc6 = x2((A) => {
            let B = [];
            for (let Q in FE0.AlgorithmId) {
                let Z = FE0.AlgorithmId[Q];
                if (A[Z] === void 0) continue;
                B.push({
                    algorithmId: () => Z,
                    checksumConstructor: () => A[Z]
                })
            }
            return {
                _checksumAlgorithms: B,
                addChecksumAlgorithm(Q) {
                    this._checksumAlgorithms.push(Q)
                },
                checksumAlgorithms() {
                    return this._checksumAlgorithms
                }
            }
        }, "getChecksumConfiguration"),
        Oc6 = x2((A) => {
            let B = {};
            return A.checksumAlgorithms().forEach((Q) => {
                B[Q.algorithmId()] = Q.checksumConstructor()
            }), B
        }, "resolveChecksumRuntimeConfig"),
        Tc6 = x2((A) => {
            let B = A.retryStrategy;
            return {
                setRetryStrategy(Q) {
                    B = Q
                },
                retryStrategy() {
                    return B
                }
            }
        }, "getRetryConfiguration"),
        Pc6 = x2((A) => {
            let B = {};
            return B.retryStrategy = A.retryStrategy(), B
        }, "resolveRetryRuntimeConfig"),
        PJB = x2((A) => {
            return {
                ...Rc6(A),
                ...Tc6(A)
            }
        }, "getDefaultExtensionConfiguration"),
        Sc6 = PJB,
        jc6 = x2((A) => {
            return {
                ...Oc6(A),
                ...Pc6(A)
            }
        }, "resolveDefaultRuntimeConfig");

    function G_1(A) {
        return encodeURIComponent(A).replace(/[!'()*]/g, function(B) {
            return "%" + B.charCodeAt(0).toString(16).toUpperCase()
        })
    }
    x2(G_1, "extendedEncodeURIComponent");
    var yc6 = x2((A) => Array.isArray(A) ? A : [A], "getArrayIfSingleItem"),
        SJB = x2((A) => {
            for (let Q in A)
                if (A.hasOwnProperty(Q) && A[Q]["#text"] !== void 0) A[Q] = A[Q]["#text"];
                else if (typeof A[Q] === "object" && A[Q] !== null) A[Q] = SJB(A[Q]);
            return A
        }, "getValueFromTextNode"),
        zD1 = x2(function() {
            let A = Object.getPrototypeOf(this).constructor,
                Q = new(Function.bind.apply(String, [null, ...arguments]));
            return Object.setPrototypeOf(Q, A.prototype), Q
        }, "StringWrapper");
    zD1.prototype = Object.create(String.prototype, {
        constructor: {
            value: zD1,
            enumerable: !1,
            writable: !0,
            configurable: !0
        }
    });
    Object.setPrototypeOf(zD1, String);
    var jJB = class A extends zD1 {
        deserializeJSON() {
            return JSON.parse(super.toString())
        }
        toJSON() {
            return super.toString()
        }
        static fromObject(B) {
            if (B instanceof A) return B;
            else if (B instanceof String || typeof B === "string") return new A(B);
            return new A(JSON.stringify(B))
        }
    };
    x2(jJB, "LazyJsonString");
    var kc6 = jJB;

    function HE0(A, B, Q) {
        let Z, D, G;
        if (typeof B === "undefined" && typeof Q === "undefined") Z = {}, G = A;
        else if (Z = A, typeof B === "function") return D = B, G = Q, vc6(Z, D, G);
        else G = B;
        for (let F of Object.keys(G)) {
            if (!Array.isArray(G[F])) {
                Z[F] = G[F];
                continue
            }
            yJB(Z, null, G, F)
        }
        return Z
    }
    x2(HE0, "map");
    var _c6 = x2((A) => {
            let B = {};
            for (let [Q, Z] of Object.entries(A || {})) B[Q] = [, Z];
            return B
        }, "convertMap"),
        xc6 = x2((A, B) => {
            let Q = {};
            for (let Z in B) yJB(Q, A, B, Z);
            return Q
        }, "take"),
        vc6 = x2((A, B, Q) => {
            return HE0(A, Object.entries(Q).reduce((Z, [D, G]) => {
                if (Array.isArray(G)) Z[D] = G;
                else if (typeof G === "function") Z[D] = [B, G()];
                else Z[D] = [B, G];
                return Z
            }, {}))
        }, "mapWithFilter"),
        yJB = x2((A, B, Q, Z) => {
            if (B !== null) {
                let F = Q[Z];
                if (typeof F === "function") F = [, F];
                let [I = bc6, Y = fc6, W = Z] = F;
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
        bc6 = x2((A) => A != null, "nonNullish"),
        fc6 = x2((A) => A, "pass"),
        hc6 = x2((A, B, Q, Z, D, G) => {
            if (B != null && B[Q] !== void 0) {
                let F = Z();
                if (F.length <= 0) throw new Error("Empty value provided for input HTTP label: " + Q + ".");
                A = A.replace(D, G ? F.split("/").map((I) => G_1(I)).join("/") : G_1(F))
            } else throw new Error("No value provided for input HTTP label: " + Q + ".");
            return A
        }, "resolvedPath"),
        gc6 = x2((A) => {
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
        JE0 = x2((A) => {
            if (A == null) return {};
            if (Array.isArray(A)) return A.filter((B) => B != null).map(JE0);
            if (typeof A === "object") {
                let B = {};
                for (let Q of Object.keys(A)) {
                    if (A[Q] == null) continue;
                    B[Q] = JE0(A[Q])
                }
                return B
            }
            return A
        }, "_json");

    function kJB(A, B, Q) {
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
    x2(kJB, "splitEvery")
});