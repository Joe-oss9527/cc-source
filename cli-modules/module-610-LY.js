var LY = E((sQ5, HRA) => {
    var {
        types: mN,
        inspect: URQ
    } = W1("node:util"), {
        markAsUncloneable: wRQ
    } = W1("node:worker_threads"), {
        toUSVString: $RQ
    } = e4(), B2 = {};
    B2.converters = {};
    B2.util = {};
    B2.errors = {};
    B2.errors.exception = function(A) {
        return new TypeError(`${A.header}: ${A.message}`)
    };
    B2.errors.conversionFailed = function(A) {
        let B = A.types.length === 1 ? "" : " one of",
            Q = `${A.argument} could not be converted to${B}: ${A.types.join(", ")}.`;
        return B2.errors.exception({
            header: A.prefix,
            message: Q
        })
    };
    B2.errors.invalidArgument = function(A) {
        return B2.errors.exception({
            header: A.prefix,
            message: `"${A.value}" is an invalid ${A.type}.`
        })
    };
    B2.brandCheck = function(A, B, Q) {
        if (Q?.strict !== !1) {
            if (!(A instanceof B)) {
                let Z = new TypeError("Illegal invocation");
                throw Z.code = "ERR_INVALID_THIS", Z
            }
        } else if (A?.[Symbol.toStringTag] !== B.prototype[Symbol.toStringTag]) {
            let Z = new TypeError("Illegal invocation");
            throw Z.code = "ERR_INVALID_THIS", Z
        }
    };
    B2.argumentLengthCheck = function({
        length: A
    }, B, Q) {
        if (A < B) throw B2.errors.exception({
            message: `${B} argument${B!==1?"s":""} required, but${A?" only":""} ${A} found.`,
            header: Q
        })
    };
    B2.illegalConstructor = function() {
        throw B2.errors.exception({
            header: "TypeError",
            message: "Illegal constructor"
        })
    };
    B2.util.Type = function(A) {
        switch (typeof A) {
            case "undefined":
                return "Undefined";
            case "boolean":
                return "Boolean";
            case "string":
                return "String";
            case "symbol":
                return "Symbol";
            case "number":
                return "Number";
            case "bigint":
                return "BigInt";
            case "function":
            case "object": {
                if (A === null) return "Null";
                return "Object"
            }
        }
    };
    B2.util.markAsUncloneable = wRQ || (() => {});
    B2.util.ConvertToInt = function(A, B, Q, Z) {
        let D, G;
        if (B === 64)
            if (D = Math.pow(2, 53) - 1, Q === "unsigned") G = 0;
            else G = Math.pow(-2, 53) + 1;
        else if (Q === "unsigned") G = 0, D = Math.pow(2, B) - 1;
        else G = Math.pow(-2, B) - 1, D = Math.pow(2, B - 1) - 1;
        let F = Number(A);
        if (F === 0) F = 0;
        if (Z?.enforceRange === !0) {
            if (Number.isNaN(F) || F === Number.POSITIVE_INFINITY || F === Number.NEGATIVE_INFINITY) throw B2.errors.exception({
                header: "Integer conversion",
                message: `Could not convert ${B2.util.Stringify(A)} to an integer.`
            });
            if (F = B2.util.IntegerPart(F), F < G || F > D) throw B2.errors.exception({
                header: "Integer conversion",
                message: `Value must be between ${G}-${D}, got ${F}.`
            });
            return F
        }
        if (!Number.isNaN(F) && Z?.clamp === !0) {
            if (F = Math.min(Math.max(F, G), D), Math.floor(F) % 2 === 0) F = Math.floor(F);
            else F = Math.ceil(F);
            return F
        }
        if (Number.isNaN(F) || F === 0 && Object.is(0, F) || F === Number.POSITIVE_INFINITY || F === Number.NEGATIVE_INFINITY) return 0;
        if (F = B2.util.IntegerPart(F), F = F % Math.pow(2, B), Q === "signed" && F >= Math.pow(2, B) - 1) return F - Math.pow(2, B);
        return F
    };
    B2.util.IntegerPart = function(A) {
        let B = Math.floor(Math.abs(A));
        if (A < 0) return -1 * B;
        return B
    };
    B2.util.Stringify = function(A) {
        switch (B2.util.Type(A)) {
            case "Symbol":
                return `Symbol(${A.description})`;
            case "Object":
                return URQ(A);
            case "String":
                return `"${A}"`;
            default:
                return `${A}`
        }
    };
    B2.sequenceConverter = function(A) {
        return (B, Q, Z, D) => {
            if (B2.util.Type(B) !== "Object") throw B2.errors.exception({
                header: Q,
                message: `${Z} (${B2.util.Stringify(B)}) is not iterable.`
            });
            let G = typeof D === "function" ? D() : B?.[Symbol.iterator]?.(),
                F = [],
                I = 0;
            if (G === void 0 || typeof G.next !== "function") throw B2.errors.exception({
                header: Q,
                message: `${Z} is not iterable.`
            });
            while (!0) {
                let {
                    done: Y,
                    value: W
                } = G.next();
                if (Y) break;
                F.push(A(W, Q, `${Z}[${I++}]`))
            }
            return F
        }
    };
    B2.recordConverter = function(A, B) {
        return (Q, Z, D) => {
            if (B2.util.Type(Q) !== "Object") throw B2.errors.exception({
                header: Z,
                message: `${D} ("${B2.util.Type(Q)}") is not an Object.`
            });
            let G = {};
            if (!mN.isProxy(Q)) {
                let I = [...Object.getOwnPropertyNames(Q), ...Object.getOwnPropertySymbols(Q)];
                for (let Y of I) {
                    let W = A(Y, Z, D),
                        J = B(Q[Y], Z, D);
                    G[W] = J
                }
                return G
            }
            let F = Reflect.ownKeys(Q);
            for (let I of F)
                if (Reflect.getOwnPropertyDescriptor(Q, I)?.enumerable) {
                    let W = A(I, Z, D),
                        J = B(Q[I], Z, D);
                    G[W] = J
                } return G
        }
    };
    B2.interfaceConverter = function(A) {
        return (B, Q, Z, D) => {
            if (D?.strict !== !1 && !(B instanceof A)) throw B2.errors.exception({
                header: Q,
                message: `Expected ${Z} ("${B2.util.Stringify(B)}") to be an instance of ${A.name}.`
            });
            return B
        }
    };
    B2.dictionaryConverter = function(A) {
        return (B, Q, Z) => {
            let D = B2.util.Type(B),
                G = {};
            if (D === "Null" || D === "Undefined") return G;
            else if (D !== "Object") throw B2.errors.exception({
                header: Q,
                message: `Expected ${B} to be one of: Null, Undefined, Object.`
            });
            for (let F of A) {
                let {
                    key: I,
                    defaultValue: Y,
                    required: W,
                    converter: J
                } = F;
                if (W === !0) {
                    if (!Object.hasOwn(B, I)) throw B2.errors.exception({
                        header: Q,
                        message: `Missing required key "${I}".`
                    })
                }
                let X = B[I],
                    V = Object.hasOwn(F, "defaultValue");
                if (V && X !== null) X ??= Y();
                if (W || V || X !== void 0) {
                    if (X = J(X, Q, `${Z}.${I}`), F.allowedValues && !F.allowedValues.includes(X)) throw B2.errors.exception({
                        header: Q,
                        message: `${X} is not an accepted type. Expected one of ${F.allowedValues.join(", ")}.`
                    });
                    G[I] = X
                }
            }
            return G
        }
    };
    B2.nullableConverter = function(A) {
        return (B, Q, Z) => {
            if (B === null) return B;
            return A(B, Q, Z)
        }
    };
    B2.converters.DOMString = function(A, B, Q, Z) {
        if (A === null && Z?.legacyNullToEmptyString) return "";
        if (typeof A === "symbol") throw B2.errors.exception({
            header: B,
            message: `${Q} is a symbol, which cannot be converted to a DOMString.`
        });
        return String(A)
    };
    B2.converters.ByteString = function(A, B, Q) {
        let Z = B2.converters.DOMString(A, B, Q);
        for (let D = 0; D < Z.length; D++)
            if (Z.charCodeAt(D) > 255) throw new TypeError(`Cannot convert argument to a ByteString because the character at index ${D} has a value of ${Z.charCodeAt(D)} which is greater than 255.`);
        return Z
    };
    B2.converters.USVString = $RQ;
    B2.converters.boolean = function(A) {
        return Boolean(A)
    };
    B2.converters.any = function(A) {
        return A
    };
    B2.converters["long long"] = function(A, B, Q) {
        return B2.util.ConvertToInt(A, 64, "signed", void 0, B, Q)
    };
    B2.converters["unsigned long long"] = function(A, B, Q) {
        return B2.util.ConvertToInt(A, 64, "unsigned", void 0, B, Q)
    };
    B2.converters["unsigned long"] = function(A, B, Q) {
        return B2.util.ConvertToInt(A, 32, "unsigned", void 0, B, Q)
    };
    B2.converters["unsigned short"] = function(A, B, Q, Z) {
        return B2.util.ConvertToInt(A, 16, "unsigned", Z, B, Q)
    };
    B2.converters.ArrayBuffer = function(A, B, Q, Z) {
        if (B2.util.Type(A) !== "Object" || !mN.isAnyArrayBuffer(A)) throw B2.errors.conversionFailed({
            prefix: B,
            argument: `${Q} ("${B2.util.Stringify(A)}")`,
            types: ["ArrayBuffer"]
        });
        if (Z?.allowShared === !1 && mN.isSharedArrayBuffer(A)) throw B2.errors.exception({
            header: "ArrayBuffer",
            message: "SharedArrayBuffer is not allowed."
        });
        if (A.resizable || A.growable) throw B2.errors.exception({
            header: "ArrayBuffer",
            message: "Received a resizable ArrayBuffer."
        });
        return A
    };
    B2.converters.TypedArray = function(A, B, Q, Z, D) {
        if (B2.util.Type(A) !== "Object" || !mN.isTypedArray(A) || A.constructor.name !== B.name) throw B2.errors.conversionFailed({
            prefix: Q,
            argument: `${Z} ("${B2.util.Stringify(A)}")`,
            types: [B.name]
        });
        if (D?.allowShared === !1 && mN.isSharedArrayBuffer(A.buffer)) throw B2.errors.exception({
            header: "ArrayBuffer",
            message: "SharedArrayBuffer is not allowed."
        });
        if (A.buffer.resizable || A.buffer.growable) throw B2.errors.exception({
            header: "ArrayBuffer",
            message: "Received a resizable ArrayBuffer."
        });
        return A
    };
    B2.converters.DataView = function(A, B, Q, Z) {
        if (B2.util.Type(A) !== "Object" || !mN.isDataView(A)) throw B2.errors.exception({
            header: B,
            message: `${Q} is not a DataView.`
        });
        if (Z?.allowShared === !1 && mN.isSharedArrayBuffer(A.buffer)) throw B2.errors.exception({
            header: "ArrayBuffer",
            message: "SharedArrayBuffer is not allowed."
        });
        if (A.buffer.resizable || A.buffer.growable) throw B2.errors.exception({
            header: "ArrayBuffer",
            message: "Received a resizable ArrayBuffer."
        });
        return A
    };
    B2.converters.BufferSource = function(A, B, Q, Z) {
        if (mN.isAnyArrayBuffer(A)) return B2.converters.ArrayBuffer(A, B, Q, {
            ...Z,
            allowShared: !1
        });
        if (mN.isTypedArray(A)) return B2.converters.TypedArray(A, A.constructor, B, Q, {
            ...Z,
            allowShared: !1
        });
        if (mN.isDataView(A)) return B2.converters.DataView(A, B, Q, {
            ...Z,
            allowShared: !1
        });
        throw B2.errors.conversionFailed({
            prefix: B,
            argument: `${Q} ("${B2.util.Stringify(A)}")`,
            types: ["BufferSource"]
        })
    };
    B2.converters["sequence<ByteString>"] = B2.sequenceConverter(B2.converters.ByteString);
    B2.converters["sequence<sequence<ByteString>>"] = B2.sequenceConverter(B2.converters["sequence<ByteString>"]);
    B2.converters["record<ByteString, ByteString>"] = B2.recordConverter(B2.converters.ByteString, B2.converters.ByteString);
    HRA.exports = {
        webidl: B2
    }
});