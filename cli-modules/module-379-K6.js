var K6 = E((ot8, dAA) => {
    var {
        defineProperty: bn1,
        getOwnPropertyDescriptor: iu9,
        getOwnPropertyNames: nu9
    } = Object, au9 = Object.prototype.hasOwnProperty, su9 = (A, B) => {
        for (var Q in B) bn1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, ru9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of nu9(B))
                if (!au9.call(A, D) && D !== Q) bn1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = iu9(B, D)) || Z.enumerable
                })
        }
        return A
    }, ou9 = (A) => ru9(bn1({}, "__esModule", {
        value: !0
    }), A), vAA = {};
    su9(vAA, {
        LazyJsonString: () => zh,
        NumericValue: () => mAA,
        copyDocumentWithTransform: () => G91,
        dateToUtcString: () => Hm9,
        expectBoolean: () => Am9,
        expectByte: () => vn1,
        expectFloat32: () => iK1,
        expectInt: () => Qm9,
        expectInt32: () => _n1,
        expectLong: () => Y91,
        expectNonNull: () => Dm9,
        expectNumber: () => I91,
        expectObject: () => bAA,
        expectShort: () => xn1,
        expectString: () => Gm9,
        expectUnion: () => Fm9,
        handleFloat: () => Wm9,
        limitedParseDouble: () => gn1,
        limitedParseFloat: () => Jm9,
        limitedParseFloat32: () => Xm9,
        logger: () => W91,
        nv: () => bm9,
        parseBoolean: () => eu9,
        parseEpochTimestamp: () => Mm9,
        parseRfc3339DateTime: () => Em9,
        parseRfc3339DateTimeWithOffset: () => wm9,
        parseRfc7231DateTime: () => Lm9,
        quoteHeader: () => _m9,
        splitEvery: () => xm9,
        splitHeader: () => vm9,
        strictParseByte: () => uAA,
        strictParseDouble: () => hn1,
        strictParseFloat: () => Im9,
        strictParseFloat32: () => fAA,
        strictParseInt: () => Vm9,
        strictParseInt32: () => Km9,
        strictParseLong: () => gAA,
        strictParseShort: () => fp
    });
    dAA.exports = ou9(vAA);
    var tu9 = bQ(),
        G91 = (A, B, Q = (Z) => Z) => {
            let Z = tu9.NormalizedSchema.of(B);
            switch (typeof A) {
                case "undefined":
                case "boolean":
                case "number":
                case "string":
                case "bigint":
                case "symbol":
                    return Q(A, Z);
                case "function":
                case "object":
                    if (A === null) return Q(null, Z);
                    if (Array.isArray(A)) {
                        let G = new Array(A.length),
                            F = 0;
                        for (let I of A) G[F++] = G91(I, Z.getValueSchema(), Q);
                        return Q(G, Z)
                    }
                    if ("byteLength" in A) {
                        let G = new Uint8Array(A.byteLength);
                        return G.set(A, 0), Q(G, Z)
                    }
                    if (A instanceof Date) return Q(A, Z);
                    let D = {};
                    if (Z.isMapSchema())
                        for (let G of Object.keys(A)) D[G] = G91(A[G], Z.getValueSchema(), Q);
                    else if (Z.isStructSchema())
                        for (let [G, F] of Z.structIterator()) D[G] = G91(A[G], F, Q);
                    else if (Z.isDocumentSchema())
                        for (let G of Object.keys(A)) D[G] = G91(A[G], Z.getValueSchema(), Q);
                    return Q(D, Z);
                default:
                    return Q(A, Z)
            }
        },
        eu9 = (A) => {
            switch (A) {
                case "true":
                    return !0;
                case "false":
                    return !1;
                default:
                    throw new Error(`Unable to parse boolean value "${A}"`)
            }
        },
        Am9 = (A) => {
            if (A === null || A === void 0) return;
            if (typeof A === "number") {
                if (A === 0 || A === 1) W91.warn(nK1(`Expected boolean, got ${typeof A}: ${A}`));
                if (A === 0) return !1;
                if (A === 1) return !0
            }
            if (typeof A === "string") {
                let B = A.toLowerCase();
                if (B === "false" || B === "true") W91.warn(nK1(`Expected boolean, got ${typeof A}: ${A}`));
                if (B === "false") return !1;
                if (B === "true") return !0
            }
            if (typeof A === "boolean") return A;
            throw new TypeError(`Expected boolean, got ${typeof A}: ${A}`)
        },
        I91 = (A) => {
            if (A === null || A === void 0) return;
            if (typeof A === "string") {
                let B = parseFloat(A);
                if (!Number.isNaN(B)) {
                    if (String(B) !== String(A)) W91.warn(nK1(`Expected number but observed string: ${A}`));
                    return B
                }
            }
            if (typeof A === "number") return A;
            throw new TypeError(`Expected number, got ${typeof A}: ${A}`)
        },
        Bm9 = Math.ceil(340282346638528860000000000000000000000),
        iK1 = (A) => {
            let B = I91(A);
            if (B !== void 0 && !Number.isNaN(B) && B !== 1 / 0 && B !== -1 / 0) {
                if (Math.abs(B) > Bm9) throw new TypeError(`Expected 32-bit float, got ${A}`)
            }
            return B
        },
        Y91 = (A) => {
            if (A === null || A === void 0) return;
            if (Number.isInteger(A) && !Number.isNaN(A)) return A;
            throw new TypeError(`Expected integer, got ${typeof A}: ${A}`)
        },
        Qm9 = Y91,
        _n1 = (A) => fn1(A, 32),
        xn1 = (A) => fn1(A, 16),
        vn1 = (A) => fn1(A, 8),
        fn1 = (A, B) => {
            let Q = Y91(A);
            if (Q !== void 0 && Zm9(Q, B) !== Q) throw new TypeError(`Expected ${B}-bit integer, got ${A}`);
            return Q
        },
        Zm9 = (A, B) => {
            switch (B) {
                case 32:
                    return Int32Array.of(A)[0];
                case 16:
                    return Int16Array.of(A)[0];
                case 8:
                    return Int8Array.of(A)[0]
            }
        },
        Dm9 = (A, B) => {
            if (A === null || A === void 0) {
                if (B) throw new TypeError(`Expected a non-null value for ${B}`);
                throw new TypeError("Expected a non-null value")
            }
            return A
        },
        bAA = (A) => {
            if (A === null || A === void 0) return;
            if (typeof A === "object" && !Array.isArray(A)) return A;
            let B = Array.isArray(A) ? "array" : typeof A;
            throw new TypeError(`Expected object, got ${B}: ${A}`)
        },
        Gm9 = (A) => {
            if (A === null || A === void 0) return;
            if (typeof A === "string") return A;
            if (["boolean", "number", "bigint"].includes(typeof A)) return W91.warn(nK1(`Expected string, got ${typeof A}: ${A}`)), String(A);
            throw new TypeError(`Expected string, got ${typeof A}: ${A}`)
        },
        Fm9 = (A) => {
            if (A === null || A === void 0) return;
            let B = bAA(A),
                Q = Object.entries(B).filter(([, Z]) => Z != null).map(([Z]) => Z);
            if (Q.length === 0) throw new TypeError("Unions must have exactly one non-null member. None were found.");
            if (Q.length > 1) throw new TypeError(`Unions must have exactly one non-null member. Keys ${Q} were not null.`);
            return B
        },
        hn1 = (A) => {
            if (typeof A == "string") return I91(gp(A));
            return I91(A)
        },
        Im9 = hn1,
        fAA = (A) => {
            if (typeof A == "string") return iK1(gp(A));
            return iK1(A)
        },
        Ym9 = /(-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?)|(-?Infinity)|(NaN)/g,
        gp = (A) => {
            let B = A.match(Ym9);
            if (B === null || B[0].length !== A.length) throw new TypeError("Expected real number, got implicit NaN");
            return parseFloat(A)
        },
        gn1 = (A) => {
            if (typeof A == "string") return hAA(A);
            return I91(A)
        },
        Wm9 = gn1,
        Jm9 = gn1,
        Xm9 = (A) => {
            if (typeof A == "string") return hAA(A);
            return iK1(A)
        },
        hAA = (A) => {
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
        },
        gAA = (A) => {
            if (typeof A === "string") return Y91(gp(A));
            return Y91(A)
        },
        Vm9 = gAA,
        Km9 = (A) => {
            if (typeof A === "string") return _n1(gp(A));
            return _n1(A)
        },
        fp = (A) => {
            if (typeof A === "string") return xn1(gp(A));
            return xn1(A)
        },
        uAA = (A) => {
            if (typeof A === "string") return vn1(gp(A));
            return vn1(A)
        },
        nK1 = (A) => {
            return String(new TypeError(A).stack || A).split(`
`).slice(0, 5).filter((B) => !B.includes("stackTraceWarning")).join(`
`)
        },
        W91 = {
            warn: console.warn
        },
        Cm9 = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
        un1 = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    function Hm9(A) {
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
        return `${Cm9[Z]}, ${Y} ${un1[Q]} ${B} ${W}:${J}:${X} GMT`
    }
    var zm9 = new RegExp(/^(\d{4})-(\d{2})-(\d{2})[tT](\d{2}):(\d{2}):(\d{2})(?:\.(\d+))?[zZ]$/),
        Em9 = (A) => {
            if (A === null || A === void 0) return;
            if (typeof A !== "string") throw new TypeError("RFC-3339 date-times must be expressed as strings");
            let B = zm9.exec(A);
            if (!B) throw new TypeError("Invalid RFC-3339 date-time value");
            let [Q, Z, D, G, F, I, Y, W] = B, J = fp(hp(Z)), X = wN(D, "month", 1, 12), V = wN(G, "day", 1, 31);
            return F91(J, X, V, {
                hours: F,
                minutes: I,
                seconds: Y,
                fractionalMilliseconds: W
            })
        },
        Um9 = new RegExp(/^(\d{4})-(\d{2})-(\d{2})[tT](\d{2}):(\d{2}):(\d{2})(?:\.(\d+))?(([-+]\d{2}\:\d{2})|[zZ])$/),
        wm9 = (A) => {
            if (A === null || A === void 0) return;
            if (typeof A !== "string") throw new TypeError("RFC-3339 date-times must be expressed as strings");
            let B = Um9.exec(A);
            if (!B) throw new TypeError("Invalid RFC-3339 date-time value");
            let [Q, Z, D, G, F, I, Y, W, J] = B, X = fp(hp(Z)), V = wN(D, "month", 1, 12), K = wN(G, "day", 1, 31), C = F91(X, V, K, {
                hours: F,
                minutes: I,
                seconds: Y,
                fractionalMilliseconds: W
            });
            if (J.toUpperCase() != "Z") C.setTime(C.getTime() - km9(J));
            return C
        },
        $m9 = new RegExp(/^(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun), (\d{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{4}) (\d{1,2}):(\d{2}):(\d{2})(?:\.(\d+))? GMT$/),
        qm9 = new RegExp(/^(?:Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), (\d{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-(\d{2}) (\d{1,2}):(\d{2}):(\d{2})(?:\.(\d+))? GMT$/),
        Nm9 = new RegExp(/^(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ( [1-9]|\d{2}) (\d{1,2}):(\d{2}):(\d{2})(?:\.(\d+))? (\d{4})$/),
        Lm9 = (A) => {
            if (A === null || A === void 0) return;
            if (typeof A !== "string") throw new TypeError("RFC-7231 date-times must be expressed as strings");
            let B = $m9.exec(A);
            if (B) {
                let [Q, Z, D, G, F, I, Y, W] = B;
                return F91(fp(hp(G)), kn1(D), wN(Z, "day", 1, 31), {
                    hours: F,
                    minutes: I,
                    seconds: Y,
                    fractionalMilliseconds: W
                })
            }
            if (B = qm9.exec(A), B) {
                let [Q, Z, D, G, F, I, Y, W] = B;
                return Tm9(F91(Rm9(G), kn1(D), wN(Z, "day", 1, 31), {
                    hours: F,
                    minutes: I,
                    seconds: Y,
                    fractionalMilliseconds: W
                }))
            }
            if (B = Nm9.exec(A), B) {
                let [Q, Z, D, G, F, I, Y, W] = B;
                return F91(fp(hp(W)), kn1(Z), wN(D.trimLeft(), "day", 1, 31), {
                    hours: G,
                    minutes: F,
                    seconds: I,
                    fractionalMilliseconds: Y
                })
            }
            throw new TypeError("Invalid RFC-7231 date-time value")
        },
        Mm9 = (A) => {
            if (A === null || A === void 0) return;
            let B;
            if (typeof A === "number") B = A;
            else if (typeof A === "string") B = hn1(A);
            else if (typeof A === "object" && A.tag === 1) B = A.value;
            else throw new TypeError("Epoch timestamps must be expressed as floating point numbers or their string representation");
            if (Number.isNaN(B) || B === 1 / 0 || B === -1 / 0) throw new TypeError("Epoch timestamps must be valid, non-Infinite, non-NaN numerics");
            return new Date(Math.round(B * 1000))
        },
        F91 = (A, B, Q, Z) => {
            let D = B - 1;
            return Sm9(A, D, Q), new Date(Date.UTC(A, D, Q, wN(Z.hours, "hour", 0, 23), wN(Z.minutes, "minute", 0, 59), wN(Z.seconds, "seconds", 0, 60), ym9(Z.fractionalMilliseconds)))
        },
        Rm9 = (A) => {
            let B = new Date().getUTCFullYear(),
                Q = Math.floor(B / 100) * 100 + fp(hp(A));
            if (Q < B) return Q + 100;
            return Q
        },
        Om9 = 1576800000000,
        Tm9 = (A) => {
            if (A.getTime() - new Date().getTime() > Om9) return new Date(Date.UTC(A.getUTCFullYear() - 100, A.getUTCMonth(), A.getUTCDate(), A.getUTCHours(), A.getUTCMinutes(), A.getUTCSeconds(), A.getUTCMilliseconds()));
            return A
        },
        kn1 = (A) => {
            let B = un1.indexOf(A);
            if (B < 0) throw new TypeError(`Invalid month: ${A}`);
            return B + 1
        },
        Pm9 = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31],
        Sm9 = (A, B, Q) => {
            let Z = Pm9[B];
            if (B === 1 && jm9(A)) Z = 29;
            if (Q > Z) throw new TypeError(`Invalid day for ${un1[B]} in ${A}: ${Q}`)
        },
        jm9 = (A) => {
            return A % 4 === 0 && (A % 100 !== 0 || A % 400 === 0)
        },
        wN = (A, B, Q, Z) => {
            let D = uAA(hp(A));
            if (D < Q || D > Z) throw new TypeError(`${B} must be between ${Q} and ${Z}, inclusive`);
            return D
        },
        ym9 = (A) => {
            if (A === null || A === void 0) return 0;
            return fAA("0." + A) * 1000
        },
        km9 = (A) => {
            let B = A[0],
                Q = 1;
            if (B == "+") Q = 1;
            else if (B == "-") Q = -1;
            else throw new TypeError(`Offset direction, ${B}, must be "+" or "-"`);
            let Z = Number(A.substring(1, 3)),
                D = Number(A.substring(4, 6));
            return Q * (Z * 60 + D) * 60 * 1000
        },
        hp = (A) => {
            let B = 0;
            while (B < A.length - 1 && A.charAt(B) === "0") B++;
            if (B === 0) return A;
            return A.slice(B)
        },
        zh = function A(B) {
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
        };
    zh.from = (A) => {
        if (A && typeof A === "object" && (A instanceof zh || ("deserializeJSON" in A))) return A;
        else if (typeof A === "string" || Object.getPrototypeOf(A) === String.prototype) return zh(String(A));
        return zh(JSON.stringify(A))
    };
    zh.fromObject = zh.from;

    function _m9(A) {
        if (A.includes(",") || A.includes('"')) A = `"${A.replace(/"/g,"\\\"")}"`;
        return A
    }

    function xm9(A, B, Q) {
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
    var vm9 = (A) => {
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
        },
        mAA = class {
            constructor(A, B) {
                this.string = A, this.type = B;
                let Q = 0;
                for (let Z = 0; Z < A.length; ++Z) {
                    let D = A.charCodeAt(Z);
                    if (Z === 0 && D === 45) continue;
                    if (D === 46) {
                        if (Q) throw new Error("@smithy/core/serde - NumericValue must contain at most one decimal point.");
                        Q = 1;
                        continue
                    }
                    if (D < 48 || D > 57) throw new Error('@smithy/core/serde - NumericValue must only contain [0-9], at most one decimal point ".", and an optional negation prefix "-".')
                }
            }
            toString() {
                return this.string
            } [Symbol.hasInstance](A) {
                if (!A || typeof A !== "object") return !1;
                let B = A;
                if (typeof B.string === "string" && typeof B.type === "string" && B.constructor?.name === "NumericValue") return !0;
                return !1
            }
        };

    function bm9(A) {
        return new mAA(String(A), "bigDecimal")
    }
});