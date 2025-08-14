var QM = E((KW0) => {
    var j9 = KW0;
    j9.asPromise = WW0();
    j9.base64 = ll2();
    j9.EventEmitter = il2();
    j9.float = el2();
    j9.inquire = XW0();
    j9.utf8 = Qp2();
    j9.pool = Dp2();
    j9.LongBits = Fp2();
    j9.isNode = Boolean(typeof global !== "undefined" && global && global.process && global.process.versions && global.process.versions.node);
    j9.global = j9.isNode && global || typeof window !== "undefined" && window || typeof self !== "undefined" && self || KW0;
    j9.emptyArray = Object.freeze ? Object.freeze([]) : [];
    j9.emptyObject = Object.freeze ? Object.freeze({}) : {};
    j9.isInteger = Number.isInteger || function A(B) {
        return typeof B === "number" && isFinite(B) && Math.floor(B) === B
    };
    j9.isString = function A(B) {
        return typeof B === "string" || B instanceof String
    };
    j9.isObject = function A(B) {
        return B && typeof B === "object"
    };
    j9.isset = j9.isSet = function A(B, Q) {
        var Z = B[Q];
        if (Z != null && B.hasOwnProperty(Q)) return typeof Z !== "object" || (Array.isArray(Z) ? Z.length : Object.keys(Z).length) > 0;
        return !1
    };
    j9.Buffer = function() {
        try {
            var A = j9.inquire("buffer").Buffer;
            return A.prototype.utf8Write ? A : null
        } catch (B) {
            return null
        }
    }();
    j9._Buffer_from = null;
    j9._Buffer_allocUnsafe = null;
    j9.newBuffer = function A(B) {
        return typeof B === "number" ? j9.Buffer ? j9._Buffer_allocUnsafe(B) : new j9.Array(B) : j9.Buffer ? j9._Buffer_from(B) : typeof Uint8Array === "undefined" ? B : new Uint8Array(B)
    };
    j9.Array = typeof Uint8Array !== "undefined" ? Uint8Array : Array;
    j9.Long = j9.global.dcodeIO && j9.global.dcodeIO.Long || j9.global.Long || j9.inquire("long");
    j9.key2Re = /^true|false|0|1$/;
    j9.key32Re = /^-?(?:0|[1-9][0-9]*)$/;
    j9.key64Re = /^(?:[\\x00-\\xff]{8}|-?(?:0|[1-9][0-9]*))$/;
    j9.longToHash = function A(B) {
        return B ? j9.LongBits.from(B).toHash() : j9.LongBits.zeroHash
    };
    j9.longFromHash = function A(B, Q) {
        var Z = j9.LongBits.fromHash(B);
        if (j9.Long) return j9.Long.fromBits(Z.lo, Z.hi, Q);
        return Z.toNumber(Boolean(Q))
    };

    function Ip2(A, B, Q) {
        for (var Z = Object.keys(B), D = 0; D < Z.length; ++D)
            if (A[Z[D]] === void 0 || !Q) A[Z[D]] = B[Z[D]];
        return A
    }
    j9.merge = Ip2;
    j9.lcFirst = function A(B) {
        return B.charAt(0).toLowerCase() + B.substring(1)
    };

    function Yp2(A) {
        function B(Q, Z) {
            if (!(this instanceof B)) return new B(Q, Z);
            if (Object.defineProperty(this, "message", {
                    get: function() {
                        return Q
                    }
                }), Error.captureStackTrace) Error.captureStackTrace(this, B);
            else Object.defineProperty(this, "stack", {
                value: new Error().stack || ""
            });
            if (Z) Ip2(this, Z)
        }
        return B.prototype = Object.create(Error.prototype, {
            constructor: {
                value: B,
                writable: !0,
                enumerable: !1,
                configurable: !0
            },
            name: {
                get: function Q() {
                    return A
                },
                set: void 0,
                enumerable: !1,
                configurable: !0
            },
            toString: {
                value: function Q() {
                    return this.name + ": " + this.message
                },
                writable: !0,
                enumerable: !1,
                configurable: !0
            }
        }), B
    }
    j9.newError = Yp2;
    j9.ProtocolError = Yp2("ProtocolError");
    j9.oneOfGetter = function A(B) {
        var Q = {};
        for (var Z = 0; Z < B.length; ++Z) Q[B[Z]] = 1;
        return function() {
            for (var D = Object.keys(this), G = D.length - 1; G > -1; --G)
                if (Q[D[G]] === 1 && this[D[G]] !== void 0 && this[D[G]] !== null) return D[G]
        }
    };
    j9.oneOfSetter = function A(B) {
        return function(Q) {
            for (var Z = 0; Z < B.length; ++Z)
                if (B[Z] !== Q) delete this[B[Z]]
        }
    };
    j9.toJSONOptions = {
        longs: String,
        enums: String,
        bytes: String,
        json: !0
    };
    j9._configure = function() {
        var A = j9.Buffer;
        if (!A) {
            j9._Buffer_from = j9._Buffer_allocUnsafe = null;
            return
        }
        j9._Buffer_from = A.from !== Uint8Array.from && A.from || function B(Q, Z) {
            return new A(Q, Z)
        }, j9._Buffer_allocUnsafe = A.allocUnsafe || function B(Q) {
            return new A(Q)
        }
    }
});