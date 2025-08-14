var Ci0 = E((Fp8, Ki0) => {
    /*!
     * mime-db
     * Copyright(c) 2014 Jonathan Ong
     * Copyright(c) 2015-2022 Douglas Christopher Wilson
     * MIT Licensed
     */
    Ki0.exports = Vi0()
});
var wi0 = E((LT9) => {
    /*!
     * mime-types
     * Copyright(c) 2014 Jonathan Ong
     * Copyright(c) 2015 Douglas Christopher Wilson
     * MIT Licensed
     */
    var ZV1 = Ci0(),
        ET9 = W1("path").extname,
        Hi0 = /^\s*([^;\s]*)(?:;|\s|$)/,
        UT9 = /^text\//i;
    LT9.charset = zi0;
    LT9.charsets = {
        lookup: zi0
    };
    LT9.contentType = wT9;
    LT9.extension = $T9;
    LT9.extensions = Object.create(null);
    LT9.lookup = qT9;
    LT9.types = Object.create(null);
    NT9(LT9.extensions, LT9.types);

    function zi0(A) {
        if (!A || typeof A !== "string") return !1;
        var B = Hi0.exec(A),
            Q = B && ZV1[B[1].toLowerCase()];
        if (Q && Q.charset) return Q.charset;
        if (B && UT9.test(B[1])) return "UTF-8";
        return !1
    }

    function wT9(A) {
        if (!A || typeof A !== "string") return !1;
        var B = A.indexOf("/") === -1 ? LT9.lookup(A) : A;
        if (!B) return !1;
        if (B.indexOf("charset") === -1) {
            var Q = LT9.charset(B);
            if (Q) B += "; charset=" + Q.toLowerCase()
        }
        return B
    }

    function $T9(A) {
        if (!A || typeof A !== "string") return !1;
        var B = Hi0.exec(A),
            Q = B && LT9.extensions[B[1].toLowerCase()];
        if (!Q || !Q.length) return !1;
        return Q[0]
    }

    function qT9(A) {
        if (!A || typeof A !== "string") return !1;
        var B = ET9("x." + A).toLowerCase().substr(1);
        if (!B) return !1;
        return LT9.types[B] || !1
    }

    function NT9(A, B) {
        var Q = ["nginx", "apache", void 0, "iana"];
        Object.keys(ZV1).forEach(function Z(D) {
            var G = ZV1[D],
                F = G.extensions;
            if (!F || !F.length) return;
            A[D] = F;
            for (var I = 0; I < F.length; I++) {
                var Y = F[I];
                if (B[Y]) {
                    var W = Q.indexOf(ZV1[B[Y]].source),
                        J = Q.indexOf(G.source);
                    if (B[Y] !== "application/octet-stream" && (W > J || W === J && B[Y].substr(0, 12) === "application/")) continue
                }
                B[Y] = D
            }
        })
    }
});
var qi0 = E((Yp8, $i0) => {
    $i0.exports = TT9;

    function TT9(A) {
        var B = typeof setImmediate == "function" ? setImmediate : typeof process == "object" && typeof process.nextTick == "function" ? process.nextTick : null;
        if (B) B(A);
        else setTimeout(A, 0)
    }
});
var Kp1 = E((Wp8, Li0) => {
    var Ni0 = qi0();
    Li0.exports = PT9;

    function PT9(A) {
        var B = !1;
        return Ni0(function() {
                B = !0
            }),
            function Q(Z, D) {
                if (B) A(Z, D);
                else Ni0(function G() {
                    A(Z, D)
                })
            }
    }
});
var Cp1 = E((Jp8, Mi0) => {
    Mi0.exports = ST9;

    function ST9(A) {
        Object.keys(A.jobs).forEach(jT9.bind(A)), A.jobs = {}
    }

    function jT9(A) {
        if (typeof this.jobs[A] == "function") this.jobs[A]()
    }
});
var Hp1 = E((Xp8, Oi0) => {
    var Ri0 = Kp1(),
        yT9 = Cp1();
    Oi0.exports = kT9;

    function kT9(A, B, Q, Z) {
        var D = Q.keyedList ? Q.keyedList[Q.index] : Q.index;
        Q.jobs[D] = _T9(B, D, A[D], function(G, F) {
            if (!(D in Q.jobs)) return;
            if (delete Q.jobs[D], G) yT9(Q);
            else Q.results[D] = F;
            Z(G, Q.results)
        })
    }

    function _T9(A, B, Q, Z) {
        var D;
        if (A.length == 2) D = A(Q, Ri0(Z));
        else D = A(Q, B, Ri0(Z));
        return D
    }
});
var zp1 = E((Vp8, Ti0) => {
    Ti0.exports = xT9;

    function xT9(A, B) {
        var Q = !Array.isArray(A),
            Z = {
                index: 0,
                keyedList: Q || B ? Object.keys(A) : null,
                jobs: {},
                results: Q ? {} : [],
                size: Q ? Object.keys(A).length : A.length
            };
        if (B) Z.keyedList.sort(Q ? B : function(D, G) {
            return B(A[D], A[G])
        });
        return Z
    }
});
var Ep1 = E((Kp8, Pi0) => {
    var vT9 = Cp1(),
        bT9 = Kp1();
    Pi0.exports = fT9;

    function fT9(A) {
        if (!Object.keys(this.jobs).length) return;
        this.index = this.size, vT9(this), bT9(A)(null, this.results)
    }
});
var ji0 = E((Cp8, Si0) => {
    var hT9 = Hp1(),
        gT9 = zp1(),
        uT9 = Ep1();
    Si0.exports = mT9;

    function mT9(A, B, Q) {
        var Z = gT9(A);
        while (Z.index < (Z.keyedList || A).length) hT9(A, B, Z, function(D, G) {
            if (D) {
                Q(D, G);
                return
            }
            if (Object.keys(Z.jobs).length === 0) {
                Q(null, Z.results);
                return
            }
        }), Z.index++;
        return uT9.bind(Z, Q)
    }
});
var Up1 = E((Hp8, DV1) => {
    var yi0 = Hp1(),
        dT9 = zp1(),
        cT9 = Ep1();
    DV1.exports = lT9;
    DV1.exports.ascending = ki0;
    DV1.exports.descending = pT9;

    function lT9(A, B, Q, Z) {
        var D = dT9(A, Q);
        return yi0(A, B, D, function G(F, I) {
            if (F) {
                Z(F, I);
                return
            }
            if (D.index++, D.index < (D.keyedList || A).length) {
                yi0(A, B, D, G);
                return
            }
            Z(null, D.results)
        }), cT9.bind(D, Z)
    }

    function ki0(A, B) {
        return A < B ? -1 : A > B ? 1 : 0
    }

    function pT9(A, B) {
        return -1 * ki0(A, B)
    }
});
var xi0 = E((zp8, _i0) => {
    var iT9 = Up1();
    _i0.exports = nT9;

    function nT9(A, B, Q) {
        return iT9(A, B, null, Q)
    }
});
var bi0 = E((Ep8, vi0) => {
    vi0.exports = {
        parallel: ji0(),
        serial: xi0(),
        serialOrdered: Up1()
    }
});
var wp1 = E((Up8, fi0) => {
    fi0.exports = Object
});
var gi0 = E((wp8, hi0) => {
    hi0.exports = Error
});
var mi0 = E(($p8, ui0) => {
    ui0.exports = EvalError
});
var ci0 = E((qp8, di0) => {
    di0.exports = RangeError
});
var pi0 = E((Np8, li0) => {
    li0.exports = ReferenceError
});
var ni0 = E((Lp8, ii0) => {
    ii0.exports = SyntaxError
});
var GV1 = E((Mp8, ai0) => {
    ai0.exports = TypeError
});
var ri0 = E((Rp8, si0) => {
    si0.exports = URIError
});
var ti0 = E((Op8, oi0) => {
    oi0.exports = Math.abs
});
var An0 = E((Tp8, ei0) => {
    ei0.exports = Math.floor
});
var Qn0 = E((Pp8, Bn0) => {
    Bn0.exports = Math.max
});
var Dn0 = E((Sp8, Zn0) => {
    Zn0.exports = Math.min
});
var Fn0 = E((jp8, Gn0) => {
    Gn0.exports = Math.pow
});
var Yn0 = E((yp8, In0) => {
    In0.exports = Math.round
});
var Jn0 = E((kp8, Wn0) => {
    Wn0.exports = Number.isNaN || function A(B) {
        return B !== B
    }
});
var Vn0 = E((_p8, Xn0) => {
    var aT9 = Jn0();
    Xn0.exports = function A(B) {
        if (aT9(B) || B === 0) return B;
        return B < 0 ? -1 : 1
    }
});
var Cn0 = E((xp8, Kn0) => {
    Kn0.exports = Object.getOwnPropertyDescriptor
});
var $p1 = E((vp8, Hn0) => {
    var FV1 = Cn0();
    if (FV1) try {
        FV1([], "length")
    } catch (A) {
        FV1 = null
    }
    Hn0.exports = FV1
});
var En0 = E((bp8, zn0) => {
    var IV1 = Object.defineProperty || !1;
    if (IV1) try {
        IV1({}, "a", {
            value: 1
        })
    } catch (A) {
        IV1 = !1
    }
    zn0.exports = IV1
});
var qp1 = E((fp8, Un0) => {
    Un0.exports = function A() {
        if (typeof Symbol !== "function" || typeof Object.getOwnPropertySymbols !== "function") return !1;
        if (typeof Symbol.iterator === "symbol") return !0;
        var B = {},
            Q = Symbol("test"),
            Z = Object(Q);
        if (typeof Q === "string") return !1;
        if (Object.prototype.toString.call(Q) !== "[object Symbol]") return !1;
        if (Object.prototype.toString.call(Z) !== "[object Symbol]") return !1;
        var D = 42;
        B[Q] = D;
        for (var G in B) return !1;
        if (typeof Object.keys === "function" && Object.keys(B).length !== 0) return !1;
        if (typeof Object.getOwnPropertyNames === "function" && Object.getOwnPropertyNames(B).length !== 0) return !1;
        var F = Object.getOwnPropertySymbols(B);
        if (F.length !== 1 || F[0] !== Q) return !1;
        if (!Object.prototype.propertyIsEnumerable.call(B, Q)) return !1;
        if (typeof Object.getOwnPropertyDescriptor === "function") {
            var I = Object.getOwnPropertyDescriptor(B, Q);
            if (I.value !== D || I.enumerable !== !0) return !1
        }
        return !0
    }
});
var qn0 = E((hp8, $n0) => {
    var wn0 = typeof Symbol !== "undefined" && Symbol,
        sT9 = qp1();
    $n0.exports = function A() {
        if (typeof wn0 !== "function") return !1;
        if (typeof Symbol !== "function") return !1;
        if (typeof wn0("foo") !== "symbol") return !1;
        if (typeof Symbol("bar") !== "symbol") return !1;
        return sT9()
    }
});
var Np1 = E((gp8, Nn0) => {
    Nn0.exports = typeof Reflect !== "undefined" && Reflect.getPrototypeOf || null
});
var Lp1 = E((up8, Ln0) => {
    var rT9 = wp1();
    Ln0.exports = rT9.getPrototypeOf || null
});
var On0 = E((mp8, Rn0) => {
    var oT9 = "Function.prototype.bind called on incompatible ",
        tT9 = Object.prototype.toString,
        eT9 = Math.max,
        AP9 = "[object Function]",
        Mn0 = function A(B, Q) {
            var Z = [];
            for (var D = 0; D < B.length; D += 1) Z[D] = B[D];
            for (var G = 0; G < Q.length; G += 1) Z[G + B.length] = Q[G];
            return Z
        },
        BP9 = function A(B, Q) {
            var Z = [];
            for (var D = Q || 0, G = 0; D < B.length; D += 1, G += 1) Z[G] = B[D];
            return Z
        },
        QP9 = function(A, B) {
            var Q = "";
            for (var Z = 0; Z < A.length; Z += 1)
                if (Q += A[Z], Z + 1 < A.length) Q += B;
            return Q
        };
    Rn0.exports = function A(B) {
        var Q = this;
        if (typeof Q !== "function" || tT9.apply(Q) !== AP9) throw new TypeError(oT9 + Q);
        var Z = BP9(arguments, 1),
            D, G = function() {
                if (this instanceof D) {
                    var J = Q.apply(this, Mn0(Z, arguments));
                    if (Object(J) === J) return J;
                    return this
                }
                return Q.apply(B, Mn0(Z, arguments))
            },
            F = eT9(0, Q.length - Z.length),
            I = [];
        for (var Y = 0; Y < F; Y++) I[Y] = "$" + Y;
        if (D = Function("binder", "return function (" + QP9(I, ",") + "){ return binder.apply(this,arguments); }")(G), Q.prototype) {
            var W = function J() {};
            W.prototype = Q.prototype, D.prototype = new W, W.prototype = null
        }
        return D
    }
});
var LB1 = E((dp8, Tn0) => {
    var ZP9 = On0();
    Tn0.exports = Function.prototype.bind || ZP9
});
var YV1 = E((cp8, Pn0) => {
    Pn0.exports = Function.prototype.call
});
var Mp1 = E((lp8, Sn0) => {
    Sn0.exports = Function.prototype.apply
});
var yn0 = E((pp8, jn0) => {
    jn0.exports = typeof Reflect !== "undefined" && Reflect && Reflect.apply
});
var _n0 = E((ip8, kn0) => {
    var DP9 = LB1(),
        GP9 = Mp1(),
        FP9 = YV1(),
        IP9 = yn0();
    kn0.exports = IP9 || DP9.call(FP9, GP9)
});
var vn0 = E((np8, xn0) => {
    var YP9 = LB1(),
        WP9 = GV1(),
        JP9 = YV1(),
        XP9 = _n0();
    xn0.exports = function A(B) {
        if (B.length < 1 || typeof B[0] !== "function") throw new WP9("a function is required");
        return XP9(YP9, JP9, B)
    }
});
var mn0 = E((ap8, un0) => {
    var VP9 = vn0(),
        bn0 = $p1(),
        hn0;
    try {
        hn0 = [].__proto__ === Array.prototype
    } catch (A) {
        if (!A || typeof A !== "object" || !("code" in A) || A.code !== "ERR_PROTO_ACCESS") throw A
    }
    var Rp1 = !!hn0 && bn0 && bn0(Object.prototype, "__proto__"),
        gn0 = Object,
        fn0 = gn0.getPrototypeOf;
    un0.exports = Rp1 && typeof Rp1.get === "function" ? VP9([Rp1.get]) : typeof fn0 === "function" ? function A(B) {
        return fn0(B == null ? B : gn0(B))
    } : !1
});
var in0 = E((sp8, pn0) => {
    var dn0 = Np1(),
        cn0 = Lp1(),
        ln0 = mn0();
    pn0.exports = dn0 ? function A(B) {
        return dn0(B)
    } : cn0 ? function A(B) {
        if (!B || typeof B !== "object" && typeof B !== "function") throw new TypeError("getProto: not an object");
        return cn0(B)
    } : ln0 ? function A(B) {
        return ln0(B)
    } : null
});
var Op1 = E((rp8, nn0) => {
    var KP9 = Function.prototype.call,
        CP9 = Object.prototype.hasOwnProperty,
        HP9 = LB1();
    nn0.exports = HP9.call(KP9, CP9)
});
var en0 = E((op8, tn0) => {
    var V6, zP9 = wp1(),
        EP9 = gi0(),
        UP9 = mi0(),
        wP9 = ci0(),
        $P9 = pi0(),
        Fp = ni0(),
        Gp = GV1(),
        qP9 = ri0(),
        NP9 = ti0(),
        LP9 = An0(),
        MP9 = Qn0(),
        RP9 = Dn0(),
        OP9 = Fn0(),
        TP9 = Yn0(),
        PP9 = Vn0(),
        rn0 = Function,
        Tp1 = function(A) {
            try {
                return rn0('"use strict"; return (' + A + ").constructor;")()
            } catch (B) {}
        },
        MB1 = $p1(),
        SP9 = En0(),
        Pp1 = function() {
            throw new Gp
        },
        jP9 = MB1 ? function() {
            try {
                return arguments.callee, Pp1
            } catch (A) {
                try {
                    return MB1(arguments, "callee").get
                } catch (B) {
                    return Pp1
                }
            }
        }() : Pp1,
        Zp = qn0()(),
        FI = in0(),
        yP9 = Lp1(),
        kP9 = Np1(),
        on0 = Mp1(),
        RB1 = YV1(),
        Dp = {},
        _P9 = typeof Uint8Array === "undefined" || !FI ? V6 : FI(Uint8Array),
        of = {
            __proto__: null,
            "%AggregateError%": typeof AggregateError === "undefined" ? V6 : AggregateError,
            "%Array%": Array,
            "%ArrayBuffer%": typeof ArrayBuffer === "undefined" ? V6 : ArrayBuffer,
            "%ArrayIteratorPrototype%": Zp && FI ? FI([][Symbol.iterator]()) : V6,
            "%AsyncFromSyncIteratorPrototype%": V6,
            "%AsyncFunction%": Dp,
            "%AsyncGenerator%": Dp,
            "%AsyncGeneratorFunction%": Dp,
            "%AsyncIteratorPrototype%": Dp,
            "%Atomics%": typeof Atomics === "undefined" ? V6 : Atomics,
            "%BigInt%": typeof BigInt === "undefined" ? V6 : BigInt,
            "%BigInt64Array%": typeof BigInt64Array === "undefined" ? V6 : BigInt64Array,
            "%BigUint64Array%": typeof BigUint64Array === "undefined" ? V6 : BigUint64Array,
            "%Boolean%": Boolean,
            "%DataView%": typeof DataView === "undefined" ? V6 : DataView,
            "%Date%": Date,
            "%decodeURI%": decodeURI,
            "%decodeURIComponent%": decodeURIComponent,
            "%encodeURI%": encodeURI,
            "%encodeURIComponent%": encodeURIComponent,
            "%Error%": EP9,
            "%eval%": eval,
            "%EvalError%": UP9,
            "%Float16Array%": typeof Float16Array === "undefined" ? V6 : Float16Array,
            "%Float32Array%": typeof Float32Array === "undefined" ? V6 : Float32Array,
            "%Float64Array%": typeof Float64Array === "undefined" ? V6 : Float64Array,
            "%FinalizationRegistry%": typeof FinalizationRegistry === "undefined" ? V6 : FinalizationRegistry,
            "%Function%": rn0,
            "%GeneratorFunction%": Dp,
            "%Int8Array%": typeof Int8Array === "undefined" ? V6 : Int8Array,
            "%Int16Array%": typeof Int16Array === "undefined" ? V6 : Int16Array,
            "%Int32Array%": typeof Int32Array === "undefined" ? V6 : Int32Array,
            "%isFinite%": isFinite,
            "%isNaN%": isNaN,
            "%IteratorPrototype%": Zp && FI ? FI(FI([][Symbol.iterator]())) : V6,
            "%JSON%": typeof JSON === "object" ? JSON : V6,
            "%Map%": typeof Map === "undefined" ? V6 : Map,
            "%MapIteratorPrototype%": typeof Map === "undefined" || !Zp || !FI ? V6 : FI(new Map()[Symbol.iterator]()),
            "%Math%": Math,
            "%Number%": Number,
            "%Object%": zP9,
            "%Object.getOwnPropertyDescriptor%": MB1,
            "%parseFloat%": parseFloat,
            "%parseInt%": parseInt,
            "%Promise%": typeof Promise === "undefined" ? V6 : Promise,
            "%Proxy%": typeof Proxy === "undefined" ? V6 : Proxy,
            "%RangeError%": wP9,
            "%ReferenceError%": $P9,
            "%Reflect%": typeof Reflect === "undefined" ? V6 : Reflect,
            "%RegExp%": RegExp,
            "%Set%": typeof Set === "undefined" ? V6 : Set,
            "%SetIteratorPrototype%": typeof Set === "undefined" || !Zp || !FI ? V6 : FI(new Set()[Symbol.iterator]()),
            "%SharedArrayBuffer%": typeof SharedArrayBuffer === "undefined" ? V6 : SharedArrayBuffer,
            "%String%": String,
            "%StringIteratorPrototype%": Zp && FI ? FI("" [Symbol.iterator]()) : V6,
            "%Symbol%": Zp ? Symbol : V6,
            "%SyntaxError%": Fp,
            "%ThrowTypeError%": jP9,
            "%TypedArray%": _P9,
            "%TypeError%": Gp,
            "%Uint8Array%": typeof Uint8Array === "undefined" ? V6 : Uint8Array,
            "%Uint8ClampedArray%": typeof Uint8ClampedArray === "undefined" ? V6 : Uint8ClampedArray,
            "%Uint16Array%": typeof Uint16Array === "undefined" ? V6 : Uint16Array,
            "%Uint32Array%": typeof Uint32Array === "undefined" ? V6 : Uint32Array,
            "%URIError%": qP9,
            "%WeakMap%": typeof WeakMap === "undefined" ? V6 : WeakMap,
            "%WeakRef%": typeof WeakRef === "undefined" ? V6 : WeakRef,
            "%WeakSet%": typeof WeakSet === "undefined" ? V6 : WeakSet,
            "%Function.prototype.call%": RB1,
            "%Function.prototype.apply%": on0,
            "%Object.defineProperty%": SP9,
            "%Object.getPrototypeOf%": yP9,
            "%Math.abs%": NP9,
            "%Math.floor%": LP9,
            "%Math.max%": MP9,
            "%Math.min%": RP9,
            "%Math.pow%": OP9,
            "%Math.round%": TP9,
            "%Math.sign%": PP9,
            "%Reflect.getPrototypeOf%": kP9
        };
    if (FI) try {
        null.error
    } catch (A) {
        Sp1 = FI(FI(A)), of ["%Error.prototype%"] = Sp1
    }
    var Sp1, xP9 = function A(B) {
            var Q;
            if (B === "%AsyncFunction%") Q = Tp1("async function () {}");
            else if (B === "%GeneratorFunction%") Q = Tp1("function* () {}");
            else if (B === "%AsyncGeneratorFunction%") Q = Tp1("async function* () {}");
            else if (B === "%AsyncGenerator%") {
                var Z = A("%AsyncGeneratorFunction%");
                if (Z) Q = Z.prototype
            } else if (B === "%AsyncIteratorPrototype%") {
                var D = A("%AsyncGenerator%");
                if (D && FI) Q = FI(D.prototype)
            }
            return of [B] = Q, Q
        },
        an0 = {
            __proto__: null,
            "%ArrayBufferPrototype%": ["ArrayBuffer", "prototype"],
            "%ArrayPrototype%": ["Array", "prototype"],
            "%ArrayProto_entries%": ["Array", "prototype", "entries"],
            "%ArrayProto_forEach%": ["Array", "prototype", "forEach"],
            "%ArrayProto_keys%": ["Array", "prototype", "keys"],
            "%ArrayProto_values%": ["Array", "prototype", "values"],
            "%AsyncFunctionPrototype%": ["AsyncFunction", "prototype"],
            "%AsyncGenerator%": ["AsyncGeneratorFunction", "prototype"],
            "%AsyncGeneratorPrototype%": ["AsyncGeneratorFunction", "prototype", "prototype"],
            "%BooleanPrototype%": ["Boolean", "prototype"],
            "%DataViewPrototype%": ["DataView", "prototype"],
            "%DatePrototype%": ["Date", "prototype"],
            "%ErrorPrototype%": ["Error", "prototype"],
            "%EvalErrorPrototype%": ["EvalError", "prototype"],
            "%Float32ArrayPrototype%": ["Float32Array", "prototype"],
            "%Float64ArrayPrototype%": ["Float64Array", "prototype"],
            "%FunctionPrototype%": ["Function", "prototype"],
            "%Generator%": ["GeneratorFunction", "prototype"],
            "%GeneratorPrototype%": ["GeneratorFunction", "prototype", "prototype"],
            "%Int8ArrayPrototype%": ["Int8Array", "prototype"],
            "%Int16ArrayPrototype%": ["Int16Array", "prototype"],
            "%Int32ArrayPrototype%": ["Int32Array", "prototype"],
            "%JSONParse%": ["JSON", "parse"],
            "%JSONStringify%": ["JSON", "stringify"],
            "%MapPrototype%": ["Map", "prototype"],
            "%NumberPrototype%": ["Number", "prototype"],
            "%ObjectPrototype%": ["Object", "prototype"],
            "%ObjProto_toString%": ["Object", "prototype", "toString"],
            "%ObjProto_valueOf%": ["Object", "prototype", "valueOf"],
            "%PromisePrototype%": ["Promise", "prototype"],
            "%PromiseProto_then%": ["Promise", "prototype", "then"],
            "%Promise_all%": ["Promise", "all"],
            "%Promise_reject%": ["Promise", "reject"],
            "%Promise_resolve%": ["Promise", "resolve"],
            "%RangeErrorPrototype%": ["RangeError", "prototype"],
            "%ReferenceErrorPrototype%": ["ReferenceError", "prototype"],
            "%RegExpPrototype%": ["RegExp", "prototype"],
            "%SetPrototype%": ["Set", "prototype"],
            "%SharedArrayBufferPrototype%": ["SharedArrayBuffer", "prototype"],
            "%StringPrototype%": ["String", "prototype"],
            "%SymbolPrototype%": ["Symbol", "prototype"],
            "%SyntaxErrorPrototype%": ["SyntaxError", "prototype"],
            "%TypedArrayPrototype%": ["TypedArray", "prototype"],
            "%TypeErrorPrototype%": ["TypeError", "prototype"],
            "%Uint8ArrayPrototype%": ["Uint8Array", "prototype"],
            "%Uint8ClampedArrayPrototype%": ["Uint8ClampedArray", "prototype"],
            "%Uint16ArrayPrototype%": ["Uint16Array", "prototype"],
            "%Uint32ArrayPrototype%": ["Uint32Array", "prototype"],
            "%URIErrorPrototype%": ["URIError", "prototype"],
            "%WeakMapPrototype%": ["WeakMap", "prototype"],
            "%WeakSetPrototype%": ["WeakSet", "prototype"]
        },
        OB1 = LB1(),
        WV1 = Op1(),
        vP9 = OB1.call(RB1, Array.prototype.concat),
        bP9 = OB1.call(on0, Array.prototype.splice),
        sn0 = OB1.call(RB1, String.prototype.replace),
        JV1 = OB1.call(RB1, String.prototype.slice),
        fP9 = OB1.call(RB1, RegExp.prototype.exec),
        hP9 = /[^%.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|%$))/g,
        gP9 = /\\(\\)?/g,
        uP9 = function A(B) {
            var Q = JV1(B, 0, 1),
                Z = JV1(B, -1);
            if (Q === "%" && Z !== "%") throw new Fp("invalid intrinsic syntax, expected closing `%`");
            else if (Z === "%" && Q !== "%") throw new Fp("invalid intrinsic syntax, expected opening `%`");
            var D = [];
            return sn0(B, hP9, function(G, F, I, Y) {
                D[D.length] = I ? sn0(Y, gP9, "$1") : F || G
            }), D
        },
        mP9 = function A(B, Q) {
            var Z = B,
                D;
            if (WV1(an0, Z)) D = an0[Z], Z = "%" + D[0] + "%";
            if (WV1(of, Z)) {
                var G = of [Z];
                if (G === Dp) G = xP9(Z);
                if (typeof G === "undefined" && !Q) throw new Gp("intrinsic " + B + " exists, but is not available. Please file an issue!");
                return {
                    alias: D,
                    name: Z,
                    value: G
                }
            }
            throw new Fp("intrinsic " + B + " does not exist!")
        };
    tn0.exports = function A(B, Q) {
        if (typeof B !== "string" || B.length === 0) throw new Gp("intrinsic name must be a non-empty string");
        if (arguments.length > 1 && typeof Q !== "boolean") throw new Gp('"allowMissing" argument must be a boolean');
        if (fP9(/^%?[^%]*%?$/, B) === null) throw new Fp("`%` may not be present anywhere but at the beginning and end of the intrinsic name");
        var Z = uP9(B),
            D = Z.length > 0 ? Z[0] : "",
            G = mP9("%" + D + "%", Q),
            F = G.name,
            I = G.value,
            Y = !1,
            W = G.alias;
        if (W) D = W[0], bP9(Z, vP9([0, 1], W));
        for (var J = 1, X = !0; J < Z.length; J += 1) {
            var V = Z[J],
                K = JV1(V, 0, 1),
                C = JV1(V, -1);
            if ((K === '"' || K === "'" || K === "`" || (C === '"' || C === "'" || C === "`")) && K !== C) throw new Fp("property names with quotes must have matching quotes");
            if (V === "constructor" || !X) Y = !0;
            if (D += "." + V, F = "%" + D + "%", WV1(of, F)) I = of [F];
            else if (I != null) {
                if (!(V in I)) {
                    if (!Q) throw new Gp("base intrinsic for " + B + " exists, but the property is not available.");
                    return
                }
                if (MB1 && J + 1 >= Z.length) {
                    var H = MB1(I, V);
                    if (X = !!H, X && "get" in H && !("originalValue" in H.get)) I = H.get;
                    else I = I[V]
                } else X = WV1(I, V), I = I[V];
                if (X && !Y) of [F] = I
            }
        }
        return I
    }
});
var Ba0 = E((tp8, Aa0) => {
    var dP9 = qp1();
    Aa0.exports = function A() {
        return dP9() && !!Symbol.toStringTag
    }
});
var Da0 = E((ep8, Za0) => {
    var cP9 = en0(),
        Qa0 = cP9("%Object.defineProperty%", !0),
        lP9 = Ba0()(),
        pP9 = Op1(),
        iP9 = GV1(),
        XV1 = lP9 ? Symbol.toStringTag : null;
    Za0.exports = function A(B, Q) {
        var Z = arguments.length > 2 && !!arguments[2] && arguments[2].force,
            D = arguments.length > 2 && !!arguments[2] && arguments[2].nonConfigurable;
        if (typeof Z !== "undefined" && typeof Z !== "boolean" || typeof D !== "undefined" && typeof D !== "boolean") throw new iP9("if provided, the `overrideIfSet` and `nonConfigurable` options must be booleans");
        if (XV1 && (Z || !pP9(B, XV1)))
            if (Qa0) Qa0(B, XV1, {
                configurable: !D,
                enumerable: !1,
                value: Q,
                writable: !1
            });
            else B[XV1] = Q
    }
});
var Fa0 = E((Ai8, Ga0) => {
    Ga0.exports = function(A, B) {
        return Object.keys(B).forEach(function(Q) {
            A[Q] = A[Q] || B[Q]
        }), A
    }
});
var Ya0 = E((Bi8, Ia0) => {
    var _p1 = Xi0(),
        nP9 = W1("util"),
        jp1 = W1("path"),
        aP9 = W1("http"),
        sP9 = W1("https"),
        rP9 = W1("url").parse,
        oP9 = W1("fs"),
        tP9 = W1("stream").Stream,
        yp1 = wi0(),
        eP9 = bi0(),
        AS9 = Da0(),
        kp1 = Fa0();
    Ia0.exports = B8;
    nP9.inherits(B8, _p1);

    function B8(A) {
        if (!(this instanceof B8)) return new B8(A);
        this._overheadLength = 0, this._valueLength = 0, this._valuesToMeasure = [], _p1.call(this), A = A || {};
        for (var B in A) this[B] = A[B]
    }
    B8.LINE_BREAK = `\r
`;
    B8.DEFAULT_CONTENT_TYPE = "application/octet-stream";
    B8.prototype.append = function(A, B, Q) {
        if (Q = Q || {}, typeof Q == "string") Q = {
            filename: Q
        };
        var Z = _p1.prototype.append.bind(this);
        if (typeof B == "number") B = "" + B;
        if (Array.isArray(B)) {
            this._error(new Error("Arrays are not supported."));
            return
        }
        var D = this._multiPartHeader(A, B, Q),
            G = this._multiPartFooter();
        Z(D), Z(B), Z(G), this._trackLength(D, B, Q)
    };
    B8.prototype._trackLength = function(A, B, Q) {
        var Z = 0;
        if (Q.knownLength != null) Z += +Q.knownLength;
        else if (Buffer.isBuffer(B)) Z = B.length;
        else if (typeof B === "string") Z = Buffer.byteLength(B);
        if (this._valueLength += Z, this._overheadLength += Buffer.byteLength(A) + B8.LINE_BREAK.length, !B || !B.path && !(B.readable && Object.prototype.hasOwnProperty.call(B, "httpVersion")) && !(B instanceof tP9)) return;
        if (!Q.knownLength) this._valuesToMeasure.push(B)
    };
    B8.prototype._lengthRetriever = function(A, B) {
        if (Object.prototype.hasOwnProperty.call(A, "fd"))
            if (A.end != null && A.end != 1 / 0 && A.start != null) B(null, A.end + 1 - (A.start ? A.start : 0));
            else oP9.stat(A.path, function(Q, Z) {
                var D;
                if (Q) {
                    B(Q);
                    return
                }
                D = Z.size - (A.start ? A.start : 0), B(null, D)
            });
        else if (Object.prototype.hasOwnProperty.call(A, "httpVersion")) B(null, +A.headers["content-length"]);
        else if (Object.prototype.hasOwnProperty.call(A, "httpModule")) A.on("response", function(Q) {
            A.pause(), B(null, +Q.headers["content-length"])
        }), A.resume();
        else B("Unknown stream")
    };
    B8.prototype._multiPartHeader = function(A, B, Q) {
        if (typeof Q.header == "string") return Q.header;
        var Z = this._getContentDisposition(B, Q),
            D = this._getContentType(B, Q),
            G = "",
            F = {
                "Content-Disposition": ["form-data", 'name="' + A + '"'].concat(Z || []),
                "Content-Type": [].concat(D || [])
            };
        if (typeof Q.header == "object") kp1(F, Q.header);
        var I;
        for (var Y in F)
            if (Object.prototype.hasOwnProperty.call(F, Y)) {
                if (I = F[Y], I == null) continue;
                if (!Array.isArray(I)) I = [I];
                if (I.length) G += Y + ": " + I.join("; ") + B8.LINE_BREAK
            } return "--" + this.getBoundary() + B8.LINE_BREAK + G + B8.LINE_BREAK
    };
    B8.prototype._getContentDisposition = function(A, B) {
        var Q, Z;
        if (typeof B.filepath === "string") Q = jp1.normalize(B.filepath).replace(/\\/g, "/");
        else if (B.filename || A.name || A.path) Q = jp1.basename(B.filename || A.name || A.path);
        else if (A.readable && Object.prototype.hasOwnProperty.call(A, "httpVersion")) Q = jp1.basename(A.client._httpMessage.path || "");
        if (Q) Z = 'filename="' + Q + '"';
        return Z
    };
    B8.prototype._getContentType = function(A, B) {
        var Q = B.contentType;
        if (!Q && A.name) Q = yp1.lookup(A.name);
        if (!Q && A.path) Q = yp1.lookup(A.path);
        if (!Q && A.readable && Object.prototype.hasOwnProperty.call(A, "httpVersion")) Q = A.headers["content-type"];
        if (!Q && (B.filepath || B.filename)) Q = yp1.lookup(B.filepath || B.filename);
        if (!Q && typeof A == "object") Q = B8.DEFAULT_CONTENT_TYPE;
        return Q
    };
    B8.prototype._multiPartFooter = function() {
        return function(A) {
            var B = B8.LINE_BREAK,
                Q = this._streams.length === 0;
            if (Q) B += this._lastBoundary();
            A(B)
        }.bind(this)
    };
    B8.prototype._lastBoundary = function() {
        return "--" + this.getBoundary() + "--" + B8.LINE_BREAK
    };
    B8.prototype.getHeaders = function(A) {
        var B, Q = {
            "content-type": "multipart/form-data; boundary=" + this.getBoundary()
        };
        for (B in A)
            if (Object.prototype.hasOwnProperty.call(A, B)) Q[B.toLowerCase()] = A[B];
        return Q
    };
    B8.prototype.setBoundary = function(A) {
        this._boundary = A
    };
    B8.prototype.getBoundary = function() {
        if (!this._boundary) this._generateBoundary();
        return this._boundary
    };
    B8.prototype.getBuffer = function() {
        var A = new Buffer.alloc(0),
            B = this.getBoundary();
        for (var Q = 0, Z = this._streams.length; Q < Z; Q++)
            if (typeof this._streams[Q] !== "function") {
                if (Buffer.isBuffer(this._streams[Q])) A = Buffer.concat([A, this._streams[Q]]);
                else A = Buffer.concat([A, Buffer.from(this._streams[Q])]);
                if (typeof this._streams[Q] !== "string" || this._streams[Q].substring(2, B.length + 2) !== B) A = Buffer.concat([A, Buffer.from(B8.LINE_BREAK)])
            } return Buffer.concat([A, Buffer.from(this._lastBoundary())])
    };
    B8.prototype._generateBoundary = function() {
        var A = "--------------------------";
        for (var B = 0; B < 24; B++) A += Math.floor(Math.random() * 10).toString(16);
        this._boundary = A
    };
    B8.prototype.getLengthSync = function() {
        var A = this._overheadLength + this._valueLength;
        if (this._streams.length) A += this._lastBoundary().length;
        if (!this.hasKnownLength()) this._error(new Error("Cannot calculate proper length in synchronous way."));
        return A
    };
    B8.prototype.hasKnownLength = function() {
        var A = !0;
        if (this._valuesToMeasure.length) A = !1;
        return A
    };
    B8.prototype.getLength = function(A) {
        var B = this._overheadLength + this._valueLength;
        if (this._streams.length) B += this._lastBoundary().length;
        if (!this._valuesToMeasure.length) {
            process.nextTick(A.bind(this, null, B));
            return
        }
        eP9.parallel(this._valuesToMeasure, this._lengthRetriever, function(Q, Z) {
            if (Q) {
                A(Q);
                return
            }
            Z.forEach(function(D) {
                B += D
            }), A(null, B)
        })
    };
    B8.prototype.submit = function(A, B) {
        var Q, Z, D = {
            method: "post"
        };
        if (typeof A == "string") A = rP9(A), Z = kp1({
            port: A.port,
            path: A.pathname,
            host: A.hostname,
            protocol: A.protocol
        }, D);
        else if (Z = kp1(A, D), !Z.port) Z.port = Z.protocol == "https:" ? 443 : 80;
        if (Z.headers = this.getHeaders(A.headers), Z.protocol == "https:") Q = sP9.request(Z);
        else Q = aP9.request(Z);
        return this.getLength(function(G, F) {
            if (G && G !== "Unknown stream") {
                this._error(G);
                return
            }
            if (F) Q.setHeader("Content-Length", F);
            if (this.pipe(Q), B) {
                var I, Y = function(W, J) {
                    return Q.removeListener("error", Y), Q.removeListener("response", I), B.call(this, W, J)
                };
                I = Y.bind(this, null), Q.on("error", Y), Q.on("response", I)
            }
        }.bind(this)), Q
    };
    B8.prototype._error = function(A) {
        if (!this.error) this.error = A, this.pause(), this.emit("error", A)
    };
    B8.prototype.toString = function() {
        return "[object FormData]"
    };
    AS9(B8, "FormData")
});
var Ma0 = E((RS9) => {
    var $S9 = W1("url").parse,
        qS9 = {
            ftp: 21,
            gopher: 70,
            http: 80,
            https: 443,
            ws: 80,
            wss: 443
        },
        NS9 = String.prototype.endsWith || function(A) {
            return A.length <= this.length && this.indexOf(A, this.length - A.length) !== -1
        };

    function LS9(A) {
        var B = typeof A === "string" ? $S9(A) : A || {},
            Q = B.protocol,
            Z = B.host,
            D = B.port;
        if (typeof Z !== "string" || !Z || typeof Q !== "string") return "";
        if (Q = Q.split(":", 1)[0], Z = Z.replace(/:\d*$/, ""), D = parseInt(D) || qS9[Q] || 0, !MS9(Z, D)) return "";
        var G = Wp("npm_config_" + Q + "_proxy") || Wp(Q + "_proxy") || Wp("npm_config_proxy") || Wp("all_proxy");
        if (G && G.indexOf("://") === -1) G = Q + "://" + G;
        return G
    }

    function MS9(A, B) {
        var Q = (Wp("npm_config_no_proxy") || Wp("no_proxy")).toLowerCase();
        if (!Q) return !0;
        if (Q === "*") return !1;
        return Q.split(/[,\s]/).every(function(Z) {
            if (!Z) return !0;
            var D = Z.match(/^(.+):(\d+)$/),
                G = D ? D[1] : Z,
                F = D ? parseInt(D[2]) : 0;
            if (F && F !== B) return !0;
            if (!/^[.*]/.test(G)) return A !== G;
            if (G.charAt(0) === "*") G = G.slice(1);
            return !NS9.call(A, G)
        })
    }

    function Wp(A) {
        return process.env[A.toLowerCase()] || process.env[A.toUpperCase()] || ""
    }
    RS9.getProxyForUrl = LS9
});
var Oa0 = E((Dn8, Ra0) => {
    var Jp = 1000,
        Xp = Jp * 60,
        Vp = Xp * 60,
        Ah = Vp * 24,
        TS9 = Ah * 7,
        PS9 = Ah * 365.25;
    Ra0.exports = function(A, B) {
        B = B || {};
        var Q = typeof A;
        if (Q === "string" && A.length > 0) return SS9(A);
        else if (Q === "number" && isFinite(A)) return B.long ? yS9(A) : jS9(A);
        throw new Error("val is not a non-empty string or a valid number. val=" + JSON.stringify(A))
    };

    function SS9(A) {
        if (A = String(A), A.length > 100) return;
        var B = /^(-?(?:\d+)?\.?\d+) *(milliseconds?|msecs?|ms|seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|weeks?|w|years?|yrs?|y)?$/i.exec(A);
        if (!B) return;
        var Q = parseFloat(B[1]),
            Z = (B[2] || "ms").toLowerCase();
        switch (Z) {
            case "years":
            case "year":
            case "yrs":
            case "yr":
            case "y":
                return Q * PS9;
            case "weeks":
            case "week":
            case "w":
                return Q * TS9;
            case "days":
            case "day":
            case "d":
                return Q * Ah;
            case "hours":
            case "hour":
            case "hrs":
            case "hr":
            case "h":
                return Q * Vp;
            case "minutes":
            case "minute":
            case "mins":
            case "min":
            case "m":
                return Q * Xp;
            case "seconds":
            case "second":
            case "secs":
            case "sec":
            case "s":
                return Q * Jp;
            case "milliseconds":
            case "millisecond":
            case "msecs":
            case "msec":
            case "ms":
                return Q;
            default:
                return
        }
    }

    function jS9(A) {
        var B = Math.abs(A);
        if (B >= Ah) return Math.round(A / Ah) + "d";
        if (B >= Vp) return Math.round(A / Vp) + "h";
        if (B >= Xp) return Math.round(A / Xp) + "m";
        if (B >= Jp) return Math.round(A / Jp) + "s";
        return A + "ms"
    }

    function yS9(A) {
        var B = Math.abs(A);
        if (B >= Ah) return HV1(A, B, Ah, "day");
        if (B >= Vp) return HV1(A, B, Vp, "hour");
        if (B >= Xp) return HV1(A, B, Xp, "minute");
        if (B >= Jp) return HV1(A, B, Jp, "second");
        return A + " ms"
    }

    function HV1(A, B, Q, Z) {
        var D = B >= Q * 1.5;
        return Math.round(A / Q) + " " + Z + (D ? "s" : "")
    }
});
var pp1 = E((Gn8, Ta0) => {
    function kS9(A) {
        Q.debug = Q, Q.default = Q, Q.coerce = Y, Q.disable = F, Q.enable = D, Q.enabled = I, Q.humanize = Oa0(), Q.destroy = W, Object.keys(A).forEach((J) => {
            Q[J] = A[J]
        }), Q.names = [], Q.skips = [], Q.formatters = {};

        function B(J) {
            let X = 0;
            for (let V = 0; V < J.length; V++) X = (X << 5) - X + J.charCodeAt(V), X |= 0;
            return Q.colors[Math.abs(X) % Q.colors.length]
        }
        Q.selectColor = B;

        function Q(J) {
            let X, V = null,
                K, C;

            function H(...z) {
                if (!H.enabled) return;
                let $ = H,
                    L = Number(new Date),
                    N = L - (X || L);
                if ($.diff = N, $.prev = X, $.curr = L, X = L, z[0] = Q.coerce(z[0]), typeof z[0] !== "string") z.unshift("%O");
                let R = 0;
                z[0] = z[0].replace(/%([a-zA-Z%])/g, (P, j) => {
                    if (P === "%%") return "%";
                    R++;
                    let b = Q.formatters[j];
                    if (typeof b === "function") {
                        let y = z[R];
                        P = b.call($, y), z.splice(R, 1), R--
                    }
                    return P
                }), Q.formatArgs.call($, z), ($.log || Q.log).apply($, z)
            }
            if (H.namespace = J, H.useColors = Q.useColors(), H.color = Q.selectColor(J), H.extend = Z, H.destroy = Q.destroy, Object.defineProperty(H, "enabled", {
                    enumerable: !0,
                    configurable: !1,
                    get: () => {
                        if (V !== null) return V;
                        if (K !== Q.namespaces) K = Q.namespaces, C = Q.enabled(J);
                        return C
                    },
                    set: (z) => {
                        V = z
                    }
                }), typeof Q.init === "function") Q.init(H);
            return H
        }

        function Z(J, X) {
            let V = Q(this.namespace + (typeof X === "undefined" ? ":" : X) + J);
            return V.log = this.log, V
        }

        function D(J) {
            Q.save(J), Q.namespaces = J, Q.names = [], Q.skips = [];
            let X = (typeof J === "string" ? J : "").trim().replace(" ", ",").split(",").filter(Boolean);
            for (let V of X)
                if (V[0] === "-") Q.skips.push(V.slice(1));
                else Q.names.push(V)
        }

        function G(J, X) {
            let V = 0,
                K = 0,
                C = -1,
                H = 0;
            while (V < J.length)
                if (K < X.length && (X[K] === J[V] || X[K] === "*"))
                    if (X[K] === "*") C = K, H = V, K++;
                    else V++, K++;
            else if (C !== -1) K = C + 1, H++, V = H;
            else return !1;
            while (K < X.length && X[K] === "*") K++;
            return K === X.length
        }

        function F() {
            let J = [...Q.names, ...Q.skips.map((X) => "-" + X)].join(",");
            return Q.enable(""), J
        }

        function I(J) {
            for (let X of Q.skips)
                if (G(J, X)) return !1;
            for (let X of Q.names)
                if (G(J, X)) return !0;
            return !1
        }

        function Y(J) {
            if (J instanceof Error) return J.stack || J.message;
            return J
        }

        function W() {
            console.warn("Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`.")
        }
        return Q.enable(Q.load()), Q
    }
    Ta0.exports = kS9
});
var Sa0 = E((Pa0, EV1) => {
    Pa0.formatArgs = xS9;
    Pa0.save = vS9;
    Pa0.load = bS9;
    Pa0.useColors = _S9;
    Pa0.storage = fS9();
    Pa0.destroy = (() => {
        let A = !1;
        return () => {
            if (!A) A = !0, console.warn("Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`.")
        }
    })();
    Pa0.colors = ["#0000CC", "#0000FF", "#0033CC", "#0033FF", "#0066CC", "#0066FF", "#0099CC", "#0099FF", "#00CC00", "#00CC33", "#00CC66", "#00CC99", "#00CCCC", "#00CCFF", "#3300CC", "#3300FF", "#3333CC", "#3333FF", "#3366CC", "#3366FF", "#3399CC", "#3399FF", "#33CC00", "#33CC33", "#33CC66", "#33CC99", "#33CCCC", "#33CCFF", "#6600CC", "#6600FF", "#6633CC", "#6633FF", "#66CC00", "#66CC33", "#9900CC", "#9900FF", "#9933CC", "#9933FF", "#99CC00", "#99CC33", "#CC0000", "#CC0033", "#CC0066", "#CC0099", "#CC00CC", "#CC00FF", "#CC3300", "#CC3333", "#CC3366", "#CC3399", "#CC33CC", "#CC33FF", "#CC6600", "#CC6633", "#CC9900", "#CC9933", "#CCCC00", "#CCCC33", "#FF0000", "#FF0033", "#FF0066", "#FF0099", "#FF00CC", "#FF00FF", "#FF3300", "#FF3333", "#FF3366", "#FF3399", "#FF33CC", "#FF33FF", "#FF6600", "#FF6633", "#FF9900", "#FF9933", "#FFCC00", "#FFCC33"];

    function _S9() {
        if (typeof window !== "undefined" && window.process && (window.process.type === "renderer" || window.process.__nwjs)) return !0;
        if (typeof navigator !== "undefined" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/(edge|trident)\/(\d+)/)) return !1;
        let A;
        return typeof document !== "undefined" && document.documentElement && document.documentElement.style && document.documentElement.style.WebkitAppearance || typeof window !== "undefined" && window.console && (window.console.firebug || window.console.exception && window.console.table) || typeof navigator !== "undefined" && navigator.userAgent && (A = navigator.userAgent.toLowerCase().match(/firefox\/(\d+)/)) && parseInt(A[1], 10) >= 31 || typeof navigator !== "undefined" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/applewebkit\/(\d+)/)
    }

    function xS9(A) {
        if (A[0] = (this.useColors ? "%c" : "") + this.namespace + (this.useColors ? " %c" : " ") + A[0] + (this.useColors ? "%c " : " ") + "+" + EV1.exports.humanize(this.diff), !this.useColors) return;
        let B = "color: " + this.color;
        A.splice(1, 0, B, "color: inherit");
        let Q = 0,
            Z = 0;
        A[0].replace(/%[a-zA-Z%]/g, (D) => {
            if (D === "%%") return;
            if (Q++, D === "%c") Z = Q
        }), A.splice(Z, 0, B)
    }
    Pa0.log = console.debug || console.log || (() => {});

    function vS9(A) {
        try {
            if (A) Pa0.storage.setItem("debug", A);
            else Pa0.storage.removeItem("debug")
        } catch (B) {}
    }

    function bS9() {
        let A;
        try {
            A = Pa0.storage.getItem("debug")
        } catch (B) {}
        if (!A && typeof process !== "undefined" && "env" in process) A = process.env.DEBUG;
        return A
    }

    function fS9() {
        try {
            return localStorage
        } catch (A) {}
    }
    EV1.exports = pp1()(Pa0);
    var {
        formatters: hS9
    } = EV1.exports;
    hS9.j = function(A) {
        try {
            return JSON.stringify(A)
        } catch (B) {
            return "[UnexpectedJSONParseError]: " + B.message
        }
    }
});
var yB1 = E((In8, ja0) => {
    ja0.exports = (A, B = process.argv) => {
        let Q = A.startsWith("-") ? "" : A.length === 1 ? "-" : "--",
            Z = B.indexOf(Q + A),
            D = B.indexOf("--");
        return Z !== -1 && (D === -1 || Z < D)
    }
});
var _a0 = E((Yn8, ka0) => {
    var iS9 = W1("os"),
        ya0 = W1("tty"),
        tH = yB1(),
        {
            env: II
        } = process,
        UV1;
    if (tH("no-color") || tH("no-colors") || tH("color=false") || tH("color=never")) UV1 = 0;
    else if (tH("color") || tH("colors") || tH("color=true") || tH("color=always")) UV1 = 1;

    function nS9() {
        if ("FORCE_COLOR" in II) {
            if (II.FORCE_COLOR === "true") return 1;
            if (II.FORCE_COLOR === "false") return 0;
            return II.FORCE_COLOR.length === 0 ? 1 : Math.min(Number.parseInt(II.FORCE_COLOR, 10), 3)
        }
    }

    function aS9(A) {
        if (A === 0) return !1;
        return {
            level: A,
            hasBasic: !0,
            has256: A >= 2,
            has16m: A >= 3
        }
    }

    function sS9(A, {
        streamIsTTY: B,
        sniffFlags: Q = !0
    } = {}) {
        let Z = nS9();
        if (Z !== void 0) UV1 = Z;
        let D = Q ? UV1 : Z;
        if (D === 0) return 0;
        if (Q) {
            if (tH("color=16m") || tH("color=full") || tH("color=truecolor")) return 3;
            if (tH("color=256")) return 2
        }
        if (A && !B && D === void 0) return 0;
        let G = D || 0;
        if (II.TERM === "dumb") return G;
        if (process.platform === "win32") {
            let F = iS9.release().split(".");
            if (Number(F[0]) >= 10 && Number(F[2]) >= 10586) return Number(F[2]) >= 14931 ? 3 : 2;
            return 1
        }
        if ("CI" in II) {
            if (["TRAVIS", "CIRCLECI", "APPVEYOR", "GITLAB_CI", "GITHUB_ACTIONS", "BUILDKITE", "DRONE"].some((F) => (F in II)) || II.CI_NAME === "codeship") return 1;
            return G
        }
        if ("TEAMCITY_VERSION" in II) return /^(9\.(0*[1-9]\d*)\.|\d{2,}\.)/.test(II.TEAMCITY_VERSION) ? 1 : 0;
        if (II.COLORTERM === "truecolor") return 3;
        if ("TERM_PROGRAM" in II) {
            let F = Number.parseInt((II.TERM_PROGRAM_VERSION || "").split(".")[0], 10);
            switch (II.TERM_PROGRAM) {
                case "iTerm.app":
                    return F >= 3 ? 3 : 2;
                case "Apple_Terminal":
                    return 2
            }
        }
        if (/-256(color)?$/i.test(II.TERM)) return 2;
        if (/^screen|^xterm|^vt100|^vt220|^rxvt|color|ansi|cygwin|linux/i.test(II.TERM)) return 1;
        if ("COLORTERM" in II) return 1;
        return G
    }

    function ip1(A, B = {}) {
        let Q = sS9(A, {
            streamIsTTY: A && A.isTTY,
            ...B
        });
        return aS9(Q)
    }
    ka0.exports = {
        supportsColor: ip1,
        stdout: ip1({
            isTTY: ya0.isatty(1)
        }),
        stderr: ip1({
            isTTY: ya0.isatty(2)
        })
    }
});
var fa0 = E((va0, $V1) => {
    var rS9 = W1("tty"),
        wV1 = W1("util");
    va0.init = Zj9;
    va0.log = Aj9;
    va0.formatArgs = tS9;
    va0.save = Bj9;
    va0.load = Qj9;
    va0.useColors = oS9;
    va0.destroy = wV1.deprecate(() => {}, "Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`.");
    va0.colors = [6, 2, 3, 4, 5, 1];
    try {
        let A = _a0();
        if (A && (A.stderr || A).level >= 2) va0.colors = [20, 21, 26, 27, 32, 33, 38, 39, 40, 41, 42, 43, 44, 45, 56, 57, 62, 63, 68, 69, 74, 75, 76, 77, 78, 79, 80, 81, 92, 93, 98, 99, 112, 113, 128, 129, 134, 135, 148, 149, 160, 161, 162, 163, 164, 165, 166, 167, 168, 169, 170, 171, 172, 173, 178, 179, 184, 185, 196, 197, 198, 199, 200, 201, 202, 203, 204, 205, 206, 207, 208, 209, 214, 215, 220, 221]
    } catch (A) {}
    va0.inspectOpts = Object.keys(process.env).filter((A) => {
        return /^debug_/i.test(A)
    }).reduce((A, B) => {
        let Q = B.substring(6).toLowerCase().replace(/_([a-z])/g, (D, G) => {
                return G.toUpperCase()
            }),
            Z = process.env[B];
        if (/^(yes|on|true|enabled)$/i.test(Z)) Z = !0;
        else if (/^(no|off|false|disabled)$/i.test(Z)) Z = !1;
        else if (Z === "null") Z = null;
        else Z = Number(Z);
        return A[Q] = Z, A
    }, {});

    function oS9() {
        return "colors" in va0.inspectOpts ? Boolean(va0.inspectOpts.colors) : rS9.isatty(process.stderr.fd)
    }

    function tS9(A) {
        let {
            namespace: B,
            useColors: Q
        } = this;
        if (Q) {
            let Z = this.color,
                D = "\x1B[3" + (Z < 8 ? Z : "8;5;" + Z),
                G = `  ${D};1m${B} \x1B[0m`;
            A[0] = G + A[0].split(`
`).join(`
` + G), A.push(D + "m+" + $V1.exports.humanize(this.diff) + "\x1B[0m")
        } else A[0] = eS9() + B + " " + A[0]
    }

    function eS9() {
        if (va0.inspectOpts.hideDate) return "";
        return new Date().toISOString() + " "
    }

    function Aj9(...A) {
        return process.stderr.write(wV1.formatWithOptions(va0.inspectOpts, ...A) + `
`)
    }

    function Bj9(A) {
        if (A) process.env.DEBUG = A;
        else delete process.env.DEBUG
    }

    function Qj9() {
        return process.env.DEBUG
    }

    function Zj9(A) {
        A.inspectOpts = {};
        let B = Object.keys(va0.inspectOpts);
        for (let Q = 0; Q < B.length; Q++) A.inspectOpts[B[Q]] = va0.inspectOpts[B[Q]]
    }
    $V1.exports = pp1()(va0);
    var {
        formatters: xa0
    } = $V1.exports;
    xa0.o = function(A) {
        return this.inspectOpts.colors = this.useColors, wV1.inspect(A, this.inspectOpts).split(`
`).map((B) => B.trim()).join(" ")
    };
    xa0.O = function(A) {
        return this.inspectOpts.colors = this.useColors, wV1.inspect(A, this.inspectOpts)
    }
});
var kB1 = E((Jn8, np1) => {
    if (typeof process === "undefined" || process.type === "renderer" || !1 || process.__nwjs) np1.exports = Sa0();
    else np1.exports = fa0()
});
var ga0 = E((Xn8, ha0) => {
    var _B1;
    ha0.exports = function() {
        if (!_B1) {
            try {
                _B1 = kB1()("follow-redirects")
            } catch (A) {}
            if (typeof _B1 !== "function") _B1 = function() {}
        }
        _B1.apply(null, arguments)
    }
});
var la0 = E((Vn8, Gi1) => {
    var vB1 = W1("url"),
        xB1 = vB1.URL,
        Xj9 = W1("http"),
        Vj9 = W1("https"),
        tp1 = W1("stream").Writable,
        ep1 = W1("assert"),
        ua0 = ga0();
    (function A() {
        var B = typeof process !== "undefined",
            Q = typeof window !== "undefined" && typeof document !== "undefined",
            Z = Zh(Error.captureStackTrace);
        if (!B && (Q || !Z)) console.warn("The follow-redirects package should be excluded from browser builds.")
    })();
    var Ai1 = !1;
    try {
        ep1(new xB1(""))
    } catch (A) {
        Ai1 = A.code === "ERR_INVALID_URL"
    }
    var Kj9 = ["auth", "host", "hostname", "href", "path", "pathname", "port", "protocol", "query", "search", "hash"],
        Bi1 = ["abort", "aborted", "connect", "error", "socket", "timeout"],
        Qi1 = Object.create(null);
    Bi1.forEach(function(A) {
        Qi1[A] = function(B, Q, Z) {
            this._redirectable.emit(A, B, Q, Z)
        }
    });
    var sp1 = bB1("ERR_INVALID_URL", "Invalid URL", TypeError),
        rp1 = bB1("ERR_FR_REDIRECTION_FAILURE", "Redirected request failed"),
        Cj9 = bB1("ERR_FR_TOO_MANY_REDIRECTS", "Maximum number of redirects exceeded", rp1),
        Hj9 = bB1("ERR_FR_MAX_BODY_LENGTH_EXCEEDED", "Request body larger than maxBodyLength limit"),
        zj9 = bB1("ERR_STREAM_WRITE_AFTER_END", "write after end"),
        Ej9 = tp1.prototype.destroy || da0;

    function WV(A, B) {
        if (tp1.call(this), this._sanitizeOptions(A), this._options = A, this._ended = !1, this._ending = !1, this._redirectCount = 0, this._redirects = [], this._requestBodyLength = 0, this._requestBodyBuffers = [], B) this.on("response", B);
        var Q = this;
        this._onNativeResponse = function(Z) {
            try {
                Q._processResponse(Z)
            } catch (D) {
                Q.emit("error", D instanceof rp1 ? D : new rp1({
                    cause: D
                }))
            }
        }, this._performRequest()
    }
    WV.prototype = Object.create(tp1.prototype);
    WV.prototype.abort = function() {
        Di1(this._currentRequest), this._currentRequest.abort(), this.emit("abort")
    };
    WV.prototype.destroy = function(A) {
        return Di1(this._currentRequest, A), Ej9.call(this, A), this
    };
    WV.prototype.write = function(A, B, Q) {
        if (this._ending) throw new zj9;
        if (!Qh(A) && !$j9(A)) throw new TypeError("data should be a string, Buffer or Uint8Array");
        if (Zh(B)) Q = B, B = null;
        if (A.length === 0) {
            if (Q) Q();
            return
        }
        if (this._requestBodyLength + A.length <= this._options.maxBodyLength) this._requestBodyLength += A.length, this._requestBodyBuffers.push({
            data: A,
            encoding: B
        }), this._currentRequest.write(A, B, Q);
        else this.emit("error", new Hj9), this.abort()
    };
    WV.prototype.end = function(A, B, Q) {
        if (Zh(A)) Q = A, A = B = null;
        else if (Zh(B)) Q = B, B = null;
        if (!A) this._ended = this._ending = !0, this._currentRequest.end(null, null, Q);
        else {
            var Z = this,
                D = this._currentRequest;
            this.write(A, B, function() {
                Z._ended = !0, D.end(null, null, Q)
            }), this._ending = !0
        }
    };
    WV.prototype.setHeader = function(A, B) {
        this._options.headers[A] = B, this._currentRequest.setHeader(A, B)
    };
    WV.prototype.removeHeader = function(A) {
        delete this._options.headers[A], this._currentRequest.removeHeader(A)
    };
    WV.prototype.setTimeout = function(A, B) {
        var Q = this;

        function Z(F) {
            F.setTimeout(A), F.removeListener("timeout", F.destroy), F.addListener("timeout", F.destroy)
        }

        function D(F) {
            if (Q._timeout) clearTimeout(Q._timeout);
            Q._timeout = setTimeout(function() {
                Q.emit("timeout"), G()
            }, A), Z(F)
        }

        function G() {
            if (Q._timeout) clearTimeout(Q._timeout), Q._timeout = null;
            if (Q.removeListener("abort", G), Q.removeListener("error", G), Q.removeListener("response", G), Q.removeListener("close", G), B) Q.removeListener("timeout", B);
            if (!Q.socket) Q._currentRequest.removeListener("socket", D)
        }
        if (B) this.on("timeout", B);
        if (this.socket) D(this.socket);
        else this._currentRequest.once("socket", D);
        return this.on("socket", Z), this.on("abort", G), this.on("error", G), this.on("response", G), this.on("close", G), this
    };
    ["flushHeaders", "getHeader", "setNoDelay", "setSocketKeepAlive"].forEach(function(A) {
        WV.prototype[A] = function(B, Q) {
            return this._currentRequest[A](B, Q)
        }
    });
    ["aborted", "connection", "socket"].forEach(function(A) {
        Object.defineProperty(WV.prototype, A, {
            get: function() {
                return this._currentRequest[A]
            }
        })
    });
    WV.prototype._sanitizeOptions = function(A) {
        if (!A.headers) A.headers = {};
        if (A.host) {
            if (!A.hostname) A.hostname = A.host;
            delete A.host
        }
        if (!A.pathname && A.path) {
            var B = A.path.indexOf("?");
            if (B < 0) A.pathname = A.path;
            else A.pathname = A.path.substring(0, B), A.search = A.path.substring(B)
        }
    };
    WV.prototype._performRequest = function() {
        var A = this._options.protocol,
            B = this._options.nativeProtocols[A];
        if (!B) throw new TypeError("Unsupported protocol " + A);
        if (this._options.agents) {
            var Q = A.slice(0, -1);
            this._options.agent = this._options.agents[Q]
        }
        var Z = this._currentRequest = B.request(this._options, this._onNativeResponse);
        Z._redirectable = this;
        for (var D of Bi1) Z.on(D, Qi1[D]);
        if (this._currentUrl = /^\//.test(this._options.path) ? vB1.format(this._options) : this._options.path, this._isRedirect) {
            var G = 0,
                F = this,
                I = this._requestBodyBuffers;
            (function Y(W) {
                if (Z === F._currentRequest) {
                    if (W) F.emit("error", W);
                    else if (G < I.length) {
                        var J = I[G++];
                        if (!Z.finished) Z.write(J.data, J.encoding, Y)
                    } else if (F._ended) Z.end()
                }
            })()
        }
    };
    WV.prototype._processResponse = function(A) {
        var B = A.statusCode;
        if (this._options.trackRedirects) this._redirects.push({
            url: this._currentUrl,
            headers: A.headers,
            statusCode: B
        });
        var Q = A.headers.location;
        if (!Q || this._options.followRedirects === !1 || B < 300 || B >= 400) {
            A.responseUrl = this._currentUrl, A.redirects = this._redirects, this.emit("response", A), this._requestBodyBuffers = [];
            return
        }
        if (Di1(this._currentRequest), A.destroy(), ++this._redirectCount > this._options.maxRedirects) throw new Cj9;
        var Z, D = this._options.beforeRedirect;
        if (D) Z = Object.assign({
            Host: A.req.getHeader("host")
        }, this._options.headers);
        var G = this._options.method;
        if ((B === 301 || B === 302) && this._options.method === "POST" || B === 303 && !/^(?:GET|HEAD)$/.test(this._options.method)) this._options.method = "GET", this._requestBodyBuffers = [], ap1(/^content-/i, this._options.headers);
        var F = ap1(/^host$/i, this._options.headers),
            I = Zi1(this._currentUrl),
            Y = F || I.host,
            W = /^\w+:/.test(Q) ? this._currentUrl : vB1.format(Object.assign(I, {
                host: Y
            })),
            J = Uj9(Q, W);
        if (ua0("redirecting to", J.href), this._isRedirect = !0, op1(J, this._options), J.protocol !== I.protocol && J.protocol !== "https:" || J.host !== Y && !wj9(J.host, Y)) ap1(/^(?:(?:proxy-)?authorization|cookie)$/i, this._options.headers);
        if (Zh(D)) {
            var X = {
                    headers: A.headers,
                    statusCode: B
                },
                V = {
                    url: W,
                    method: G,
                    headers: Z
                };
            D(this._options, X, V), this._sanitizeOptions(this._options)
        }
        this._performRequest()
    };

    function ma0(A) {
        var B = {
                maxRedirects: 21,
                maxBodyLength: 10485760
            },
            Q = {};
        return Object.keys(A).forEach(function(Z) {
            var D = Z + ":",
                G = Q[D] = A[Z],
                F = B[Z] = Object.create(G);

            function I(W, J, X) {
                if (qj9(W)) W = op1(W);
                else if (Qh(W)) W = op1(Zi1(W));
                else X = J, J = ca0(W), W = {
                    protocol: D
                };
                if (Zh(J)) X = J, J = null;
                if (J = Object.assign({
                        maxRedirects: B.maxRedirects,
                        maxBodyLength: B.maxBodyLength
                    }, W, J), J.nativeProtocols = Q, !Qh(J.host) && !Qh(J.hostname)) J.hostname = "::1";
                return ep1.equal(J.protocol, D, "protocol mismatch"), ua0("options", J), new WV(J, X)
            }

            function Y(W, J, X) {
                var V = F.request(W, J, X);
                return V.end(), V
            }
            Object.defineProperties(F, {
                request: {
                    value: I,
                    configurable: !0,
                    enumerable: !0,
                    writable: !0
                },
                get: {
                    value: Y,
                    configurable: !0,
                    enumerable: !0,
                    writable: !0
                }
            })
        }), B
    }

    function da0() {}

    function Zi1(A) {
        var B;
        if (Ai1) B = new xB1(A);
        else if (B = ca0(vB1.parse(A)), !Qh(B.protocol)) throw new sp1({
            input: A
        });
        return B
    }

    function Uj9(A, B) {
        return Ai1 ? new xB1(A, B) : Zi1(vB1.resolve(B, A))
    }

    function ca0(A) {
        if (/^\[/.test(A.hostname) && !/^\[[:0-9a-f]+\]$/i.test(A.hostname)) throw new sp1({
            input: A.href || A
        });
        if (/^\[/.test(A.host) && !/^\[[:0-9a-f]+\](:\d+)?$/i.test(A.host)) throw new sp1({
            input: A.href || A
        });
        return A
    }

    function op1(A, B) {
        var Q = B || {};
        for (var Z of Kj9) Q[Z] = A[Z];
        if (Q.hostname.startsWith("[")) Q.hostname = Q.hostname.slice(1, -1);
        if (Q.port !== "") Q.port = Number(Q.port);
        return Q.path = Q.search ? Q.pathname + Q.search : Q.pathname, Q
    }

    function ap1(A, B) {
        var Q;
        for (var Z in B)
            if (A.test(Z)) Q = B[Z], delete B[Z];
        return Q === null || typeof Q === "undefined" ? void 0 : String(Q).trim()
    }

    function bB1(A, B, Q) {
        function Z(D) {
            if (Zh(Error.captureStackTrace)) Error.captureStackTrace(this, this.constructor);
            Object.assign(this, D || {}), this.code = A, this.message = this.cause ? B + ": " + this.cause.message : B
        }
        return Z.prototype = new(Q || Error), Object.defineProperties(Z.prototype, {
            constructor: {
                value: Z,
                enumerable: !1
            },
            name: {
                value: "Error [" + A + "]",
                enumerable: !1
            }
        }), Z
    }

    function Di1(A, B) {
        for (var Q of Bi1) A.removeListener(Q, Qi1[Q]);
        A.on("error", da0), A.destroy(B)
    }

    function wj9(A, B) {
        ep1(Qh(A) && Qh(B));
        var Q = A.length - B.length - 1;
        return Q > 0 && A[Q] === "." && A.endsWith(B)
    }

    function Qh(A) {
        return typeof A === "string" || A instanceof String
    }

    function Zh(A) {
        return typeof A === "function"
    }

    function $j9(A) {
        return typeof A === "object" && "length" in A
    }

    function qj9(A) {
        return xB1 && A instanceof xB1
    }
    Gi1.exports = ma0({
        http: Xj9,
        https: Vj9
    });
    Gi1.exports.wrap = ma0
});
var hW = E((Ms0) => {
    Object.defineProperty(Ms0, "__esModule", {
        value: !0
    });
    Ms0.Log = Ms0.LogLevel = void 0;
    var Dy9 = " DEBUG ",
        Gy9 = "  INFO ",
        Fy9 = "  WARN ",
        Iy9 = " ERROR ";

    function PV1(A) {
        return A.unshift("[Statsig]"), A
    }
    Ms0.LogLevel = {
        None: 0,
        Error: 1,
        Warn: 2,
        Info: 3,
        Debug: 4
    };
    class Gh {
        static info(...A) {
            if (Gh.level >= Ms0.LogLevel.Info) console.info(Gy9, ...PV1(A))
        }
        static debug(...A) {
            if (Gh.level >= Ms0.LogLevel.Debug) console.debug(Dy9, ...PV1(A))
        }
        static warn(...A) {
            if (Gh.level >= Ms0.LogLevel.Warn) console.warn(Fy9, ...PV1(A))
        }
        static error(...A) {
            if (Gh.level >= Ms0.LogLevel.Error) console.error(Iy9, ...PV1(A))
        }
    }
    Ms0.Log = Gh;
    Gh.level = Ms0.LogLevel.Warn
});
var Fh = E((Ss0) => {
    var Ei1, Ui1, wi1;
    Object.defineProperty(Ss0, "__esModule", {
        value: !0
    });
    Ss0._getInstance = Ss0._getStatsigGlobalFlag = Ss0._getStatsigGlobal = void 0;
    var Yy9 = hW(),
        Wy9 = () => {
            return __STATSIG__ ? __STATSIG__ : SV1
        };
    Ss0._getStatsigGlobal = Wy9;
    var Jy9 = (A) => {
        return Ss0._getStatsigGlobal()[A]
    };
    Ss0._getStatsigGlobalFlag = Jy9;
    var Xy9 = (A) => {
        let B = Ss0._getStatsigGlobal();
        if (!A) {
            if (B.instances && Object.keys(B.instances).length > 1) Yy9.Log.warn("Call made to Statsig global instance without an SDK key but there is more than one client instance. If you are using mulitple clients, please specify the SDK key.");
            return B.firstInstance
        }
        return B.instances && B.instances[A]
    };
    Ss0._getInstance = Xy9;
    var Ep = "__STATSIG__",
        Os0 = typeof window !== "undefined" ? window : {},
        Ts0 = typeof global !== "undefined" ? global : {},
        Ps0 = typeof globalThis !== "undefined" ? globalThis : {},
        SV1 = (wi1 = (Ui1 = (Ei1 = Os0[Ep]) !== null && Ei1 !== void 0 ? Ei1 : Ts0[Ep]) !== null && Ui1 !== void 0 ? Ui1 : Ps0[Ep]) !== null && wi1 !== void 0 ? wi1 : {
            instance: Ss0._getInstance
        };
    Os0[Ep] = SV1;
    Ts0[Ep] = SV1;
    Ps0[Ep] = SV1
});
var yV1 = E((js0) => {
    Object.defineProperty(js0, "__esModule", {
        value: !0
    });
    js0.Diagnostics = void 0;
    var jV1 = new Map,
        Ni1 = "start",
        Li1 = "end",
        Ky9 = "statsig::diagnostics";
    js0.Diagnostics = {
        _getMarkers: (A) => {
            return jV1.get(A)
        },
        _markInitOverallStart: (A) => {
            wp(A, Up({}, Ni1, "overall"))
        },
        _markInitOverallEnd: (A, B, Q) => {
            wp(A, Up({
                success: B,
                error: B ? void 0 : {
                    name: "InitializeError",
                    message: "Failed to initialize"
                },
                evaluationDetails: Q
            }, Li1, "overall"))
        },
        _markInitNetworkReqStart: (A, B) => {
            wp(A, Up(B, Ni1, "initialize", "network_request"))
        },
        _markInitNetworkReqEnd: (A, B) => {
            wp(A, Up(B, Li1, "initialize", "network_request"))
        },
        _markInitProcessStart: (A) => {
            wp(A, Up({}, Ni1, "initialize", "process"))
        },
        _markInitProcessEnd: (A, B) => {
            wp(A, Up(B, Li1, "initialize", "process"))
        },
        _clearMarkers: (A) => {
            jV1.delete(A)
        },
        _formatError(A) {
            if (!(A && typeof A === "object")) return;
            return {
                code: Mi1(A, "code"),
                name: Mi1(A, "name"),
                message: Mi1(A, "message")
            }
        },
        _getDiagnosticsData(A, B, Q, Z) {
            var D;
            return {
                success: (A === null || A === void 0 ? void 0 : A.ok) === !0,
                statusCode: A === null || A === void 0 ? void 0 : A.status,
                sdkRegion: (D = A === null || A === void 0 ? void 0 : A.headers) === null || D === void 0 ? void 0 : D.get("x-statsig-region"),
                isDelta: Q.includes('"is_delta":true') === !0 ? !0 : void 0,
                attempt: B,
                error: js0.Diagnostics._formatError(Z)
            }
        },
        _enqueueDiagnosticsEvent(A, B, Q, Z) {
            let D = js0.Diagnostics._getMarkers(Q);
            if (D == null || D.length <= 0) return -1;
            let G = D[D.length - 1].timestamp - D[0].timestamp;
            js0.Diagnostics._clearMarkers(Q);
            let F = Cy9(A, {
                context: "initialize",
                markers: D.slice(),
                statsigOptions: Z
            });
            return B.enqueue(F), G
        }
    };

    function Up(A, B, Q, Z) {
        return Object.assign({
            key: Q,
            action: B,
            step: Z,
            timestamp: Date.now()
        }, A)
    }

    function Cy9(A, B) {
        return {
            eventName: Ky9,
            user: A,
            value: null,
            metadata: B,
            time: Date.now()
        }
    }

    function wp(A, B) {
        var Q;
        let Z = (Q = jV1.get(A)) !== null && Q !== void 0 ? Q : [];
        Z.push(B), jV1.set(A, Z)
    }

    function Mi1(A, B) {
        if (B in A) return A[B];
        return
    }
});
var kV1 = E((ys0) => {
    Object.defineProperty(ys0, "__esModule", {
        value: !0
    });
    ys0._isTypeMatch = ys0._typeOf = void 0;

    function Hy9(A) {
        return Array.isArray(A) ? "array" : typeof A
    }
    ys0._typeOf = Hy9;

    function zy9(A, B) {
        let Q = (Z) => Array.isArray(Z) ? "array" : typeof Z;
        return Q(A) === Q(B)
    }
    ys0._isTypeMatch = zy9
});
var $p = E((_s0) => {
    Object.defineProperty(_s0, "__esModule", {
        value: !0
    });
    _s0._getSortedObject = _s0._DJB2Object = _s0._DJB2 = void 0;
    var Uy9 = kV1(),
        wy9 = (A) => {
            let B = 0;
            for (let Q = 0; Q < A.length; Q++) {
                let Z = A.charCodeAt(Q);
                B = (B << 5) - B + Z, B = B & B
            }
            return String(B >>> 0)
        };
    _s0._DJB2 = wy9;
    var $y9 = (A, B) => {
        return _s0._DJB2(JSON.stringify(_s0._getSortedObject(A, B)))
    };
    _s0._DJB2Object = $y9;
    var qy9 = (A, B) => {
        if (A == null) return null;
        let Q = Object.keys(A).sort(),
            Z = {};
        return Q.forEach((D) => {
            let G = A[D];
            if (B === 0 || Uy9._typeOf(G) !== "object") {
                Z[D] = G;
                return
            }
            Z[D] = _s0._getSortedObject(G, B != null ? B - 1 : B)
        }), Z
    };
    _s0._getSortedObject = qy9
});
var cB1 = E((fs0) => {
    Object.defineProperty(fs0, "__esModule", {
        value: !0
    });
    fs0._getStorageKey = fs0._getUserStorageKey = void 0;
    var vs0 = $p();

    function bs0(A, B, Q) {
        var Z;
        if (Q) return Q(A, B);
        let D = B && B.customIDs ? B.customIDs : {},
            G = [`uid:${(Z=B===null||B===void 0?void 0:B.userID)!==null&&Z!==void 0?Z:""}`, `cids:${Object.keys(D).sort((F,I)=>F.localeCompare(I)).map((F)=>`${F}-${D[F]}`).join(",")}`, `k:${A}`];
        return vs0._DJB2(G.join("|"))
    }
    fs0._getUserStorageKey = bs0;

    function Ly9(A, B, Q) {
        if (B) return bs0(A, B, Q);
        return vs0._DJB2(`k:${A}`)
    }
    fs0._getStorageKey = Ly9
});
var lB1 = E((gs0) => {
    Object.defineProperty(gs0, "__esModule", {
        value: !0
    });
    gs0.NetworkParam = gs0.NetworkDefault = gs0.Endpoint = void 0;
    gs0.Endpoint = {
        _initialize: "initialize",
        _rgstr: "rgstr",
        _download_config_specs: "download_config_specs"
    };
    gs0.NetworkDefault = {
        [gs0.Endpoint._rgstr]: "https://prodregistryv2.org/v1",
        [gs0.Endpoint._initialize]: "https://featureassets.org/v1",
        [gs0.Endpoint._download_config_specs]: "https://api.statsigcdn.com/v1"
    };
    gs0.NetworkParam = {
        EventCount: "ec",
        SdkKey: "k",
        SdkType: "st",
        SdkVersion: "sv",
        Time: "t",
        SessionID: "sid",
        StatsigEncoded: "se",
        IsGzipped: "gz"
    }
});
var Ih = E((ms0) => {
    Object.defineProperty(ms0, "__esModule", {
        value: !0
    });
    ms0._getCurrentPageUrlSafe = ms0._addDocumentEventListenerSafe = ms0._addWindowEventListenerSafe = ms0._isServerEnv = ms0._getDocumentSafe = ms0._getWindowSafe = void 0;
    var Oy9 = () => {
        return typeof window !== "undefined" ? window : null
    };
    ms0._getWindowSafe = Oy9;
    var Ty9 = () => {
        var A;
        let B = ms0._getWindowSafe();
        return (A = B === null || B === void 0 ? void 0 : B.document) !== null && A !== void 0 ? A : null
    };
    ms0._getDocumentSafe = Ty9;
    var Py9 = () => {
        if (ms0._getDocumentSafe() !== null) return !1;
        let A = typeof process !== "undefined" && process.versions != null && process.versions.node != null;
        return typeof EdgeRuntime === "string" || A
    };
    ms0._isServerEnv = Py9;
    var Sy9 = (A, B) => {
        let Q = ms0._getWindowSafe();
        if (typeof(Q === null || Q === void 0 ? void 0 : Q.addEventListener) === "function") Q.addEventListener(A, B)
    };
    ms0._addWindowEventListenerSafe = Sy9;
    var jy9 = (A, B) => {
        let Q = ms0._getDocumentSafe();
        if (typeof(Q === null || Q === void 0 ? void 0 : Q.addEventListener) === "function") Q.addEventListener(A, B)
    };
    ms0._addDocumentEventListenerSafe = jy9;
    var yy9 = () => {
        var A;
        try {
            return (A = ms0._getWindowSafe()) === null || A === void 0 ? void 0 : A.location.href.split(/[?#]/)[0]
        } catch (B) {
            return
        }
    };
    ms0._getCurrentPageUrlSafe = yy9
});
var Ti1 = E((is0) => {
    Object.defineProperty(is0, "__esModule", {
        value: !0
    });
    is0._createLayerParameterExposure = is0._createConfigExposure = is0._mapExposures = is0._createGateExposure = is0._isExposureEvent = void 0;
    var cs0 = "statsig::config_exposure",
        ls0 = "statsig::gate_exposure",
        ps0 = "statsig::layer_exposure",
        Oi1 = (A, B, Q, Z, D) => {
            if (Q.bootstrapMetadata) Z.bootstrapMetadata = Q.bootstrapMetadata;
            return {
                eventName: A,
                user: B,
                value: null,
                metadata: gy9(Q, Z),
                secondaryExposures: D,
                time: Date.now()
            }
        },
        vy9 = ({
            eventName: A
        }) => {
            return A === ls0 || A === cs0 || A === ps0
        };
    is0._isExposureEvent = vy9;
    var by9 = (A, B, Q) => {
        var Z, D, G;
        let F = {
            gate: B.name,
            gateValue: String(B.value),
            ruleID: B.ruleID
        };
        if (((Z = B.__evaluation) === null || Z === void 0 ? void 0 : Z.version) != null) F.configVersion = B.__evaluation.version;
        return Oi1(ls0, A, B.details, F, bV1((G = (D = B.__evaluation) === null || D === void 0 ? void 0 : D.secondary_exposures) !== null && G !== void 0 ? G : [], Q))
    };
    is0._createGateExposure = by9;

    function bV1(A, B) {
        return A.map((Q) => {
            if (typeof Q === "string") return (B !== null && B !== void 0 ? B : {})[Q];
            return Q
        }).filter((Q) => Q != null)
    }
    is0._mapExposures = bV1;
    var fy9 = (A, B, Q) => {
        var Z, D, G, F;
        let I = {
            config: B.name,
            ruleID: B.ruleID
        };
        if (((Z = B.__evaluation) === null || Z === void 0 ? void 0 : Z.version) != null) I.configVersion = B.__evaluation.version;
        if (((D = B.__evaluation) === null || D === void 0 ? void 0 : D.passed) != null) I.rulePassed = String(B.__evaluation.passed);
        return Oi1(cs0, A, B.details, I, bV1((F = (G = B.__evaluation) === null || G === void 0 ? void 0 : G.secondary_exposures) !== null && F !== void 0 ? F : [], Q))
    };
    is0._createConfigExposure = fy9;
    var hy9 = (A, B, Q, Z) => {
        var D, G, F, I;
        let Y = B.__evaluation,
            W = ((D = Y === null || Y === void 0 ? void 0 : Y.explicit_parameters) === null || D === void 0 ? void 0 : D.includes(Q)) === !0,
            J = "",
            X = (G = Y === null || Y === void 0 ? void 0 : Y.undelegated_secondary_exposures) !== null && G !== void 0 ? G : [];
        if (W) J = (F = Y.allocated_experiment_name) !== null && F !== void 0 ? F : "", X = Y.secondary_exposures;
        let V = {
            config: B.name,
            parameterName: Q,
            ruleID: B.ruleID,
            allocatedExperiment: J,
            isExplicitParameter: String(W)
        };
        if (((I = B.__evaluation) === null || I === void 0 ? void 0 : I.version) != null) V.configVersion = B.__evaluation.version;
        return Oi1(ps0, A, B.details, V, bV1(X, Z))
    };
    is0._createLayerParameterExposure = hy9;
    var gy9 = (A, B) => {
        if (B.reason = A.reason, A.lcut) B.lcut = String(A.lcut);
        if (A.receivedAt) B.receivedAt = String(A.receivedAt);
        return B
    }
});
var MO = E((as0) => {
    Object.defineProperty(as0, "__esModule", {
        value: !0
    });
    as0._setObjectInStorage = as0._getObjectFromStorage = as0.Storage = void 0;
    var ly9 = hW(),
        py9 = Ih(),
        pB1 = {},
        Si1 = {
            isReady: () => !0,
            isReadyResolver: () => null,
            getProviderName: () => "InMemory",
            getItem: (A) => pB1[A] ? pB1[A] : null,
            setItem: (A, B) => {
                pB1[A] = B
            },
            removeItem: (A) => {
                delete pB1[A]
            },
            getAllKeys: () => Object.keys(pB1)
        },
        fV1 = null;
    try {
        let A = py9._getWindowSafe();
        if (A && A.localStorage && typeof A.localStorage.getItem === "function") fV1 = {
            isReady: () => !0,
            isReadyResolver: () => null,
            getProviderName: () => "LocalStorage",
            getItem: (B) => A.localStorage.getItem(B),
            setItem: (B, Q) => A.localStorage.setItem(B, Q),
            removeItem: (B) => A.localStorage.removeItem(B),
            getAllKeys: () => Object.keys(A.localStorage)
        }
    } catch (A) {
        ly9.Log.warn("Failed to setup localStorageProvider.")
    }
    var Pi1 = fV1 !== null && fV1 !== void 0 ? fV1 : Si1,
        KN = Pi1;

    function iy9(A) {
        try {
            return A()
        } catch (B) {
            if (B instanceof Error && B.name === "SecurityError") return as0.Storage._setProvider(Si1), null;
            throw B
        }
    }
    as0.Storage = {
        isReady: () => KN.isReady(),
        isReadyResolver: () => KN.isReadyResolver(),
        getProviderName: () => KN.getProviderName(),
        getItem: (A) => iy9(() => KN.getItem(A)),
        setItem: (A, B) => KN.setItem(A, B),
        removeItem: (A) => KN.removeItem(A),
        getAllKeys: () => KN.getAllKeys(),
        _setProvider: (A) => {
            Pi1 = A, KN = A
        },
        _setDisabled: (A) => {
            if (A) KN = Si1;
            else KN = Pi1
        }
    };

    function ny9(A) {
        let B = as0.Storage.getItem(A);
        return JSON.parse(B !== null && B !== void 0 ? B : "null")
    }
    as0._getObjectFromStorage = ny9;

    function ay9(A, B) {
        as0.Storage.setItem(A, JSON.stringify(B))
    }
    as0._setObjectInStorage = ay9
});
var ji1 = E((os0) => {
    Object.defineProperty(os0, "__esModule", {
        value: !0
    });
    os0.UrlConfiguration = void 0;
    var gV1 = lB1(),
        ry9 = {
            [gV1.Endpoint._initialize]: "i",
            [gV1.Endpoint._rgstr]: "e",
            [gV1.Endpoint._download_config_specs]: "d"
        };
    class rs0 {
        constructor(A, B, Q, Z) {
            if (this.customUrl = null, this.fallbackUrls = null, this.endpoint = A, this.endpointDnsKey = ry9[A], B) this.customUrl = B;
            if (!B && Q) this.customUrl = Q.endsWith("/") ? `${Q}${A}` : `${Q}/${A}`;
            if (Z) this.fallbackUrls = Z;
            let D = gV1.NetworkDefault[A];
            this.defaultUrl = `${D}/${A}`
        }
        getUrl() {
            var A;
            return (A = this.customUrl) !== null && A !== void 0 ? A : this.defaultUrl
        }
    }
    os0.UrlConfiguration = rs0
});
var dV1 = E((Ar0) => {
    Object.defineProperty(Ar0, "__esModule", {
        value: !0
    });
    Ar0._notifyVisibilityChanged = Ar0._subscribeToVisiblityChanged = Ar0._isUnloading = Ar0._isCurrentlyVisible = void 0;
    var uV1 = Ih(),
        mV1 = "foreground",
        ki1 = "background",
        es0 = [],
        yi1 = mV1,
        _i1 = !1,
        oy9 = () => {
            return yi1 === mV1
        };
    Ar0._isCurrentlyVisible = oy9;
    var ty9 = () => _i1;
    Ar0._isUnloading = ty9;
    var ey9 = (A) => {
        es0.unshift(A)
    };
    Ar0._subscribeToVisiblityChanged = ey9;
    var Ak9 = (A) => {
        if (A === yi1) return;
        yi1 = A, es0.forEach((B) => B(A))
    };
    Ar0._notifyVisibilityChanged = Ak9;
    uV1._addWindowEventListenerSafe("focus", () => {
        _i1 = !1, Ar0._notifyVisibilityChanged(mV1)
    });
    uV1._addWindowEventListenerSafe("blur", () => Ar0._notifyVisibilityChanged(ki1));
    uV1._addWindowEventListenerSafe("beforeunload", () => {
        _i1 = !0, Ar0._notifyVisibilityChanged(ki1)
    });
    uV1._addDocumentEventListenerSafe("visibilitychange", () => {
        Ar0._notifyVisibilityChanged(document.visibilityState === "visible" ? mV1 : ki1)
    })
});
var vi1 = E((Mp) => {
    var Np = Mp && Mp.__awaiter || function(A, B, Q, Z) {
        function D(G) {
            return G instanceof Q ? G : new Q(function(F) {
                F(G)
            })
        }
        return new(Q || (Q = Promise))(function(G, F) {
            function I(J) {
                try {
                    W(Z.next(J))
                } catch (X) {
                    F(X)
                }
            }

            function Y(J) {
                try {
                    W(Z.throw(J))
                } catch (X) {
                    F(X)
                }
            }

            function W(J) {
                J.done ? G(J.value) : D(J.value).then(I, Y)
            }
            W((Z = Z.apply(A, B || [])).next())
        })
    };
    Object.defineProperty(Mp, "__esModule", {
        value: !0
    });
    Mp.EventLogger = void 0;
    var Dk9 = cB1(),
        Gk9 = $p(),
        iB1 = hW(),
        Br0 = lB1(),
        xi1 = Ih(),
        Fk9 = Ti1(),
        Lp = MO(),
        Ik9 = ji1(),
        Qr0 = dV1(),
        Yk9 = 100,
        Wk9 = 1e4,
        Jk9 = 1000,
        Xk9 = 600000,
        Vk9 = 500,
        Zr0 = 200,
        nB1 = {},
        cV1 = {
            Startup: "startup",
            GainedFocus: "gained_focus"
        };
    class Yh {
        static _safeFlushAndForget(A) {
            var B;
            (B = nB1[A]) === null || B === void 0 || B.flush().catch(() => {})
        }
        static _safeRetryFailedLogs(A) {
            var B;
            (B = nB1[A]) === null || B === void 0 || B._retryFailedLogs(cV1.GainedFocus)
        }
        constructor(A, B, Q, Z) {
            var D;
            this._sdkKey = A, this._emitter = B, this._network = Q, this._options = Z, this._queue = [], this._lastExposureTimeMap = {}, this._nonExposedChecks = {}, this._hasRunQuickFlush = !1, this._creationTime = Date.now(), this._isLoggingDisabled = (Z === null || Z === void 0 ? void 0 : Z.disableLogging) === !0, this._maxQueueSize = (D = Z === null || Z === void 0 ? void 0 : Z.loggingBufferMaxSize) !== null && D !== void 0 ? D : Yk9;
            let G = Z === null || Z === void 0 ? void 0 : Z.networkConfig;
            this._logEventUrlConfig = new Ik9.UrlConfiguration(Br0.Endpoint._rgstr, G === null || G === void 0 ? void 0 : G.logEventUrl, G === null || G === void 0 ? void 0 : G.api, G === null || G === void 0 ? void 0 : G.logEventFallbackUrls)
        }
        setLoggingDisabled(A) {
            this._isLoggingDisabled = A
        }
        enqueue(A) {
            if (!this._shouldLogEvent(A)) return;
            if (this._normalizeAndAppendEvent(A), this._quickFlushIfNeeded(), this._queue.length > this._maxQueueSize) Yh._safeFlushAndForget(this._sdkKey)
        }
        incrementNonExposureCount(A) {
            var B;
            let Q = (B = this._nonExposedChecks[A]) !== null && B !== void 0 ? B : 0;
            this._nonExposedChecks[A] = Q + 1
        }
        reset() {
            this._lastExposureTimeMap = {}
        }
        start() {
            if (xi1._isServerEnv()) return;
            nB1[this._sdkKey] = this, Qr0._subscribeToVisiblityChanged((A) => {
                if (A === "background") Yh._safeFlushAndForget(this._sdkKey);
                else if (A === "foreground") Yh._safeRetryFailedLogs(this._sdkKey)
            }), this._retryFailedLogs(cV1.Startup), this._startBackgroundFlushInterval()
        }
        stop() {
            return Np(this, void 0, void 0, function*() {
                if (this._flushIntervalId) clearInterval(this._flushIntervalId), this._flushIntervalId = null;
                delete nB1[this._sdkKey], yield this.flush()
            })
        }
        flush() {
            return Np(this, void 0, void 0, function*() {
                if (this._appendAndResetNonExposedChecks(), this._queue.length === 0) return;
                let A = this._queue;
                this._queue = [], yield this._sendEvents(A)
            })
        }
        _quickFlushIfNeeded() {
            if (this._hasRunQuickFlush) return;
            if (this._hasRunQuickFlush = !0, Date.now() - this._creationTime > Zr0) return;
            setTimeout(() => Yh._safeFlushAndForget(this._sdkKey), Zr0)
        }
        _shouldLogEvent(A) {
            if (xi1._isServerEnv()) return !1;
            if (!Fk9._isExposureEvent(A)) return !0;
            let B = A.user ? A.user : {
                    statsigEnvironment: void 0
                },
                Q = Dk9._getUserStorageKey(this._sdkKey, B),
                Z = A.metadata ? A.metadata : {},
                D = [A.eventName, Q, Z.gate, Z.config, Z.ruleID, Z.allocatedExperiment, Z.parameterName, String(Z.isExplicitParameter), Z.reason].join("|"),
                G = this._lastExposureTimeMap[D],
                F = Date.now();
            if (G && F - G < Xk9) return !1;
            if (Object.keys(this._lastExposureTimeMap).length > Jk9) this._lastExposureTimeMap = {};
            return this._lastExposureTimeMap[D] = F, !0
        }
        _sendEvents(A) {
            var B, Q;
            return Np(this, void 0, void 0, function*() {
                if (this._isLoggingDisabled) return this._saveFailedLogsToStorage(A), !1;
                try {
                    let D = Qr0._isUnloading() && this._network.isBeaconSupported() && ((Q = (B = this._options) === null || B === void 0 ? void 0 : B.networkConfig) === null || Q === void 0 ? void 0 : Q.networkOverrideFunc) == null;
                    if (this._emitter({
                            name: "pre_logs_flushed",
                            events: A
                        }), (D ? yield this._sendEventsViaBeacon(A): yield this._sendEventsViaPost(A)).success) return this._emitter({
                        name: "logs_flushed",
                        events: A
                    }), !0;
                    else return iB1.Log.warn("Failed to flush events."), this._saveFailedLogsToStorage(A), !1
                } catch (Z) {
                    return iB1.Log.warn("Failed to flush events."), !1
                }
            })
        }
        _sendEventsViaPost(A) {
            var B;
            return Np(this, void 0, void 0, function*() {
                let Q = yield this._network.post(this._getRequestData(A)), Z = (B = Q === null || Q === void 0 ? void 0 : Q.code) !== null && B !== void 0 ? B : -1;
                return {
                    success: Z >= 200 && Z < 300
                }
            })
        }
        _sendEventsViaBeacon(A) {
            return Np(this, void 0, void 0, function*() {
                return {
                    success: yield this._network.beacon(this._getRequestData(A))
                }
            })
        }
        _getRequestData(A) {
            return {
                sdkKey: this._sdkKey,
                data: {
                    events: A
                },
                urlConfig: this._logEventUrlConfig,
                retries: 3,
                isCompressable: !0,
                params: {
                    [Br0.NetworkParam.EventCount]: String(A.length)
                }
            }
        }
        _saveFailedLogsToStorage(A) {
            while (A.length > Vk9) A.shift();
            let B = this._getStorageKey();
            try {
                Lp._setObjectInStorage(B, A)
            } catch (Q) {
                iB1.Log.warn("Unable to save failed logs to storage")
            }
        }
        _retryFailedLogs(A) {
            let B = this._getStorageKey();
            (() => Np(this, void 0, void 0, function*() {
                if (!Lp.Storage.isReady()) yield Lp.Storage.isReadyResolver();
                let Q = Lp._getObjectFromStorage(B);
                if (!Q) return;
                if (A === cV1.Startup) Lp.Storage.removeItem(B);
                if ((yield this._sendEvents(Q)) && A === cV1.GainedFocus) Lp.Storage.removeItem(B)
            }))().catch(() => {
                iB1.Log.warn("Failed to flush stored logs")
            })
        }
        _getStorageKey() {
            return `statsig.failed_logs.${Gk9._DJB2(this._sdkKey)}`
        }
        _normalizeAndAppendEvent(A) {
            if (A.user) A.user = Object.assign({}, A.user), delete A.user.privateAttributes;
            let B = {},
                Q = this._getCurrentPageUrl();
            if (Q) B.statsigMetadata = {
                currentPage: Q
            };
            let Z = Object.assign(Object.assign({}, A), B);
            iB1.Log.debug("Enqueued Event:", Z), this._queue.push(Z)
        }
        _appendAndResetNonExposedChecks() {
            if (Object.keys(this._nonExposedChecks).length === 0) return;
            this._normalizeAndAppendEvent({
                eventName: "statsig::non_exposed_checks",
                user: null,
                time: Date.now(),
                metadata: {
                    checks: Object.assign({}, this._nonExposedChecks)
                }
            }), this._nonExposedChecks = {}
        }
        _getCurrentPageUrl() {
            var A;
            if (((A = this._options) === null || A === void 0 ? void 0 : A.includeCurrentPageUrlWithEvents) === !1) return;
            return xi1._getCurrentPageUrlSafe()
        }
        _startBackgroundFlushInterval() {
            var A, B;
            let Q = (B = (A = this._options) === null || A === void 0 ? void 0 : A.loggingIntervalMs) !== null && B !== void 0 ? B : Wk9,
                Z = setInterval(() => {
                    let D = nB1[this._sdkKey];
                    if (!D || D._flushIntervalId !== Z) clearInterval(Z);
                    else Yh._safeFlushAndForget(this._sdkKey)
                }, Q);
            this._flushIntervalId = Z
        }
    }
    Mp.EventLogger = Yh
});
var aB1 = E((Dr0) => {
    Object.defineProperty(Dr0, "__esModule", {
        value: !0
    });
    Dr0.StatsigMetadataProvider = Dr0.SDK_VERSION = void 0;
    Dr0.SDK_VERSION = "3.12.1";
    var bi1 = {
        sdkVersion: Dr0.SDK_VERSION,
        sdkType: "js-mono"
    };
    Dr0.StatsigMetadataProvider = {
        get: () => bi1,
        add: (A) => {
            bi1 = Object.assign(Object.assign({}, bi1), A)
        }
    }
});
var Yr0 = E((Ir0) => {
    Object.defineProperty(Ir0, "__esModule", {
        value: !0
    })
});
var lV1 = E((Wr0) => {
    Object.defineProperty(Wr0, "__esModule", {
        value: !0
    });
    Wr0.getUUID = void 0;

    function Kk9() {
        if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") return crypto.randomUUID();
        let A = new Date().getTime(),
            B = typeof performance !== "undefined" && performance.now && performance.now() * 1000 || 0;
        return `xxxxxxxx-xxxx-4xxx-${"89ab"[Math.floor(Math.random()*4)]}xxx-xxxxxxxxxxxx`.replace(/[xy]/g, (Z) => {
            let D = Math.random() * 16;
            if (A > 0) D = (A + D) % 16 | 0, A = Math.floor(A / 16);
            else D = (B + D) % 16 | 0, B = Math.floor(B / 16);
            return (Z === "x" ? D : D & 7 | 8).toString(16)
        })
    }
    Wr0.getUUID = Kk9
});
var iV1 = E((Cr0) => {
    Object.defineProperty(Cr0, "__esModule", {
        value: !0
    });
    Cr0.StableID = void 0;
    var Ck9 = cB1(),
        Hk9 = hW(),
        Vr0 = MO(),
        zk9 = lV1(),
        pV1 = {};
    Cr0.StableID = {
        get: (A) => {
            if (pV1[A] == null) {
                let B = Ek9(A);
                if (B == null) B = zk9.getUUID(), Xr0(B, A);
                pV1[A] = B
            }
            return pV1[A]
        },
        setOverride: (A, B) => {
            pV1[B] = A, Xr0(A, B)
        }
    };

    function Kr0(A) {
        return `statsig.stable_id.${Ck9._getStorageKey(A)}`
    }

    function Xr0(A, B) {
        let Q = Kr0(B);
        try {
            Vr0._setObjectInStorage(Q, A)
        } catch (Z) {
            Hk9.Log.warn("Failed to save StableID")
        }
    }

    function Ek9(A) {
        let B = Kr0(A);
        return Vr0._getObjectFromStorage(B)
    }
});
var fi1 = E((zr0) => {
    Object.defineProperty(zr0, "__esModule", {
        value: !0
    });
    zr0._getFullUserHash = zr0._normalizeUser = void 0;
    var Uk9 = $p(),
        wk9 = hW();

    function $k9(A, B, Q) {
        try {
            let Z = JSON.parse(JSON.stringify(A));
            if (B != null && B.environment != null) Z.statsigEnvironment = B.environment;
            else if (Q != null) Z.statsigEnvironment = {
                tier: Q
            };
            return Z
        } catch (Z) {
            return wk9.Log.error("Failed to JSON.stringify user"), {
                statsigEnvironment: void 0
            }
        }
    }
    zr0._normalizeUser = $k9;

    function qk9(A) {
        return A ? Uk9._DJB2Object(A) : null
    }
    zr0._getFullUserHash = qk9
});
var hi1 = E((Ur0) => {
    Object.defineProperty(Ur0, "__esModule", {
        value: !0
    });
    Ur0._typedJsonParse = void 0;
    var Lk9 = hW();

    function Mk9(A, B, Q) {
        try {
            let Z = JSON.parse(A);
            if (Z && typeof Z === "object" && B in Z) return Z
        } catch (Z) {}
        return Lk9.Log.error(`Failed to parse ${Q}`), null
    }
    Ur0._typedJsonParse = Mk9
});
var Rr0 = E((Yy) => {
    var gi1 = Yy && Yy.__awaiter || function(A, B, Q, Z) {
        function D(G) {
            return G instanceof Q ? G : new Q(function(F) {
                F(G)
            })
        }
        return new(Q || (Q = Promise))(function(G, F) {
            function I(J) {
                try {
                    W(Z.next(J))
                } catch (X) {
                    F(X)
                }
            }

            function Y(J) {
                try {
                    W(Z.throw(J))
                } catch (X) {
                    F(X)
                }
            }

            function W(J) {
                J.done ? G(J.value) : D(J.value).then(I, Y)
            }
            W((Z = Z.apply(A, B || [])).next())
        })
    };
    Object.defineProperty(Yy, "__esModule", {
        value: !0
    });
    Yy._makeDataAdapterResult = Yy.DataAdapterCore = void 0;
    var nV1 = hW(),
        Rk9 = iV1(),
        aV1 = fi1(),
        Iy = MO(),
        $r0 = hi1(),
        qr0 = 10;
    class Nr0 {
        constructor(A, B) {
            this._adapterName = A, this._cacheSuffix = B, this._options = null, this._sdkKey = null, this._lastModifiedStoreKey = `statsig.last_modified_time.${B}`, this._inMemoryCache = new Lr0
        }
        attach(A, B) {
            this._sdkKey = A, this._options = B
        }
        getDataSync(A) {
            let B = A && aV1._normalizeUser(A, this._options),
                Q = this._getCacheKey(B),
                Z = this._inMemoryCache.get(Q, B);
            if (Z) return Z;
            let D = this._loadFromCache(Q);
            if (D) return this._inMemoryCache.add(Q, D), this._inMemoryCache.get(Q, B);
            return null
        }
        setData(A, B) {
            let Q = B && aV1._normalizeUser(B, this._options),
                Z = this._getCacheKey(Q);
            this._inMemoryCache.add(Z, sV1("Bootstrap", A, null, Q))
        }
        _getDataAsyncImpl(A, B, Q) {
            return gi1(this, void 0, void 0, function*() {
                if (!Iy.Storage.isReady()) yield Iy.Storage.isReadyResolver();
                let Z = A !== null && A !== void 0 ? A : this.getDataSync(B),
                    D = [this._fetchAndPrepFromNetwork(Z, B, Q)];
                if (Q === null || Q === void 0 ? void 0 : Q.timeoutMs) D.push(new Promise((G) => setTimeout(G, Q.timeoutMs)).then(() => {
                    return nV1.Log.debug("Fetching latest value timed out"), null
                }));
                return yield Promise.race(D)
            })
        }
        _prefetchDataImpl(A, B) {
            return gi1(this, void 0, void 0, function*() {
                let Q = A && aV1._normalizeUser(A, this._options),
                    Z = this._getCacheKey(Q),
                    D = yield this._getDataAsyncImpl(null, Q, B);
                if (D) this._inMemoryCache.add(Z, Object.assign(Object.assign({}, D), {
                    source: "Prefetch"
                }))
            })
        }
        _fetchAndPrepFromNetwork(A, B, Q) {
            var Z;
            return gi1(this, void 0, void 0, function*() {
                let D = (Z = A === null || A === void 0 ? void 0 : A.data) !== null && Z !== void 0 ? Z : null,
                    G = A != null && this._isCachedResultValidFor204(A, B),
                    F = yield this._fetchFromNetwork(D, B, Q, G);
                if (!F) return nV1.Log.debug("No response returned for latest value"), null;
                let I = $r0._typedJsonParse(F, "has_updates", "Response"),
                    Y = this._getSdkKey(),
                    W = Rk9.StableID.get(Y),
                    J = null;
                if ((I === null || I === void 0 ? void 0 : I.has_updates) === !0) J = sV1("Network", F, W, B);
                else if (D && (I === null || I === void 0 ? void 0 : I.has_updates) === !1) J = sV1("NetworkNotModified", D, W, B);
                else return null;
                let X = this._getCacheKey(B);
                return this._inMemoryCache.add(X, J), this._writeToCache(X, J), J
            })
        }
        _getSdkKey() {
            if (this._sdkKey != null) return this._sdkKey;
            return nV1.Log.error(`${this._adapterName} is not attached to a Client`), ""
        }
        _loadFromCache(A) {
            var B;
            let Q = (B = Iy.Storage.getItem) === null || B === void 0 ? void 0 : B.call(Iy.Storage, A);
            if (Q == null) return null;
            let Z = $r0._typedJsonParse(Q, "source", "Cached Result");
            return Z ? Object.assign(Object.assign({}, Z), {
                source: "Cache"
            }) : null
        }
        _writeToCache(A, B) {
            Iy.Storage.setItem(A, JSON.stringify(B)), this._runLocalStorageCacheEviction(A)
        }
        _runLocalStorageCacheEviction(A) {
            var B;
            let Q = (B = Iy._getObjectFromStorage(this._lastModifiedStoreKey)) !== null && B !== void 0 ? B : {};
            Q[A] = Date.now();
            let Z = Mr0(Q, qr0);
            if (Z) delete Q[Z], Iy.Storage.removeItem(Z);
            Iy._setObjectInStorage(this._lastModifiedStoreKey, Q)
        }
    }
    Yy.DataAdapterCore = Nr0;

    function sV1(A, B, Q, Z) {
        return {
            source: A,
            data: B,
            receivedAt: Date.now(),
            stableID: Q,
            fullUserHash: aV1._getFullUserHash(Z)
        }
    }
    Yy._makeDataAdapterResult = sV1;
    class Lr0 {
        constructor() {
            this._data = {}
        }
        get(A, B) {
            var Q;
            let Z = this._data[A],
                D = Z === null || Z === void 0 ? void 0 : Z.stableID,
                G = (Q = B === null || B === void 0 ? void 0 : B.customIDs) === null || Q === void 0 ? void 0 : Q.stableID;
            if (G && D && G !== D) return nV1.Log.warn("'StatsigUser.customIDs.stableID' mismatch"), null;
            return Z
        }
        add(A, B) {
            let Q = Mr0(this._data, qr0 - 1);
            if (Q) delete this._data[Q];
            this._data[A] = B
        }
        merge(A) {
            this._data = Object.assign(Object.assign({}, this._data), A)
        }
    }

    function Mr0(A, B) {
        let Q = Object.keys(A);
        if (Q.length <= B) return null;
        return Q.reduce((Z, D) => {
            let G = A[Z],
                F = A[D];
            if (typeof G === "object" && typeof F === "object") return F.receivedAt < G.receivedAt ? D : Z;
            return F < G ? D : Z
        })
    }
});
var Tr0 = E((Or0) => {
    Object.defineProperty(Or0, "__esModule", {
        value: !0
    })
});
var rV1 = E((Sr0) => {
    Object.defineProperty(Sr0, "__esModule", {
        value: !0
    });
    Sr0.SDKType = void 0;
    var Pr0 = {},
        Rp;
    Sr0.SDKType = {
        _get: (A) => {
            var B;
            return ((B = Pr0[A]) !== null && B !== void 0 ? B : "js-mono") + (Rp !== null && Rp !== void 0 ? Rp : "")
        },
        _setClientType(A, B) {
            Pr0[A] = B
        },
        _setBindingType(A) {
            if (!Rp || Rp === "-react") Rp = "-" + A
        }
    }
});
var ui1 = E((RO) => {
    var Ok9 = RO && RO.__awaiter || function(A, B, Q, Z) {
        function D(G) {
            return G instanceof Q ? G : new Q(function(F) {
                F(G)
            })
        }
        return new(Q || (Q = Promise))(function(G, F) {
            function I(J) {
                try {
                    W(Z.next(J))
                } catch (X) {
                    F(X)
                }
            }

            function Y(J) {
                try {
                    W(Z.throw(J))
                } catch (X) {
                    F(X)
                }
            }

            function W(J) {
                J.done ? G(J.value) : D(J.value).then(I, Y)
            }
            W((Z = Z.apply(A, B || [])).next())
        })
    };
    Object.defineProperty(RO, "__esModule", {
        value: !0
    });
    RO.ErrorBoundary = RO.EXCEPTION_ENDPOINT = void 0;
    var Tk9 = hW(),
        Pk9 = rV1(),
        Sk9 = aB1();
    RO.EXCEPTION_ENDPOINT = "https://statsigapi.net/v1/sdk_exception";
    var kr0 = "[Statsig] UnknownError";
    class _r0 {
        constructor(A, B, Q, Z) {
            this._sdkKey = A, this._options = B, this._emitter = Q, this._lastSeenError = Z, this._seen = new Set
        }
        wrap(A) {
            try {
                let B = A;
                yk9(B).forEach((Q) => {
                    let Z = B[Q];
                    if ("$EB" in Z) return;
                    B[Q] = (...D) => {
                        return this._capture(Q, () => Z.apply(A, D))
                    }, B[Q].$EB = !0
                })
            } catch (B) {
                this._onError("eb:wrap", B)
            }
        }
        logError(A, B) {
            this._onError(A, B)
        }
        getLastSeenErrorAndReset() {
            let A = this._lastSeenError;
            return this._lastSeenError = void 0, A !== null && A !== void 0 ? A : null
        }
        attachErrorIfNoneExists(A) {
            if (this._lastSeenError) return;
            this._lastSeenError = yr0(A)
        }
        _capture(A, B) {
            try {
                let Q = B();
                if (Q && Q instanceof Promise) return Q.catch((Z) => this._onError(A, Z));
                return Q
            } catch (Q) {
                return this._onError(A, Q), null
            }
        }
        _onError(A, B) {
            try {
                Tk9.Log.warn(`Caught error in ${A}`, {
                    error: B
                }), (() => Ok9(this, void 0, void 0, function*() {
                    var Z, D, G, F, I, Y, W;
                    let J = B ? B : Error(kr0),
                        X = J instanceof Error,
                        V = X ? J.name : "No Name",
                        K = yr0(J);
                    if (this._lastSeenError = K, this._seen.has(V)) return;
                    if (this._seen.add(V), (D = (Z = this._options) === null || Z === void 0 ? void 0 : Z.networkConfig) === null || D === void 0 ? void 0 : D.preventAllNetworkTraffic) {
                        (G = this._emitter) === null || G === void 0 || G.call(this, {
                            name: "error",
                            error: B,
                            tag: A
                        });
                        return
                    }
                    let C = Pk9.SDKType._get(this._sdkKey),
                        H = Sk9.StatsigMetadataProvider.get(),
                        z = X ? J.stack : jk9(J),
                        $ = JSON.stringify(Object.assign({
                            tag: A,
                            exception: V,
                            info: z
                        }, Object.assign(Object.assign({}, H), {
                            sdkType: C
                        })));
                    yield((Y = (I = (F = this._options) === null || F === void 0 ? void 0 : F.networkConfig) === null || I === void 0 ? void 0 : I.networkOverrideFunc) !== null && Y !== void 0 ? Y : fetch)(RO.EXCEPTION_ENDPOINT, {
                        method: "POST",
                        headers: {
                            "STATSIG-API-KEY": this._sdkKey,
                            "STATSIG-SDK-TYPE": String(C),
                            "STATSIG-SDK-VERSION": String(H.sdkVersion),
                            "Content-Type": "application/json"
                        },
                        body: $
                    }), (W = this._emitter) === null || W === void 0 || W.call(this, {
                        name: "error",
                        error: B,
                        tag: A
                    })
                }))().then(() => {}).catch(() => {})
            } catch (Q) {}
        }
    }
    RO.ErrorBoundary = _r0;

    function yr0(A) {
        if (A instanceof Error) return A;
        else if (typeof A === "string") return new Error(A);
        else return new Error("An unknown error occurred.")
    }

    function jk9(A) {
        try {
            return JSON.stringify(A)
        } catch (B) {
            return kr0
        }
    }

    function yk9(A) {
        let B = new Set,
            Q = Object.getPrototypeOf(A);
        while (Q && Q !== Object.prototype) Object.getOwnPropertyNames(Q).filter((Z) => typeof(Q === null || Q === void 0 ? void 0 : Q[Z]) === "function").forEach((Z) => B.add(Z)), Q = Object.getPrototypeOf(Q);
        return Array.from(B)
    }
});
var vr0 = E((xr0) => {
    Object.defineProperty(xr0, "__esModule", {
        value: !0
    })
});
var fr0 = E((br0) => {
    Object.defineProperty(br0, "__esModule", {
        value: !0
    })
});
var gr0 = E((hr0) => {
    Object.defineProperty(hr0, "__esModule", {
        value: !0
    })
});
var mi1 = E((ur0) => {
    Object.defineProperty(ur0, "__esModule", {
        value: !0
    });
    ur0.createMemoKey = ur0.MemoPrefix = void 0;
    ur0.MemoPrefix = {
        _gate: "g",
        _dynamicConfig: "c",
        _experiment: "e",
        _layer: "l",
        _paramStore: "p"
    };
    var kk9 = new Set([]),
        _k9 = new Set(["userPersistedValues"]);

    function xk9(A, B, Q) {
        let Z = `${A}|${B}`;
        if (!Q) return Z;
        for (let D of Object.keys(Q)) {
            if (_k9.has(D)) return;
            if (kk9.has(D)) Z += `|${D}=true`;
            else Z += `|${D}=${Q[D]}`
        }
        return Z
    }
    ur0.createMemoKey = xk9
});
var dr0 = E((Op) => {
    var bk9 = Op && Op.__awaiter || function(A, B, Q, Z) {
        function D(G) {
            return G instanceof Q ? G : new Q(function(F) {
                F(G)
            })
        }
        return new(Q || (Q = Promise))(function(G, F) {
            function I(J) {
                try {
                    W(Z.next(J))
                } catch (X) {
                    F(X)
                }
            }

            function Y(J) {
                try {
                    W(Z.throw(J))
                } catch (X) {
                    F(X)
                }
            }

            function W(J) {
                J.done ? G(J.value) : D(J.value).then(I, Y)
            }
            W((Z = Z.apply(A, B || [])).next())
        })
    };
    Object.defineProperty(Op, "__esModule", {
        value: !0
    });
    Op._fetchTxtRecords = void 0;
    var fk9 = new Uint8Array([0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 13, 102, 101, 97, 116, 117, 114, 101, 97, 115, 115, 101, 116, 115, 3, 111, 114, 103, 0, 0, 16, 0, 1]),
        hk9 = "https://cloudflare-dns.com/dns-query",
        gk9 = ["i", "e", "d"],
        uk9 = 200;

    function mk9(A) {
        return bk9(this, void 0, void 0, function*() {
            let B = yield A(hk9, {
                method: "POST",
                headers: {
                    "Content-Type": "application/dns-message",
                    Accept: "application/dns-message"
                },
                body: fk9
            });
            if (!B.ok) {
                let D = new Error("Failed to fetch TXT records from DNS");
                throw D.name = "DnsTxtFetchError", D
            }
            let Q = yield B.arrayBuffer(), Z = new Uint8Array(Q);
            return dk9(Z)
        })
    }
    Op._fetchTxtRecords = mk9;

    function dk9(A) {
        let B = A.findIndex((Z, D) => D < uk9 && String.fromCharCode(Z) === "=" && gk9.includes(String.fromCharCode(A[D - 1])));
        if (B === -1) {
            let Z = new Error("Failed to parse TXT records from DNS");
            throw Z.name = "DnsTxtParseError", Z
        }
        let Q = "";
        for (let Z = B - 1; Z < A.length; Z++) Q += String.fromCharCode(A[Z]);
        return Q.split(",")
    }
});
var sr0 = E((Wy) => {
    var cr0 = Wy && Wy.__awaiter || function(A, B, Q, Z) {
        function D(G) {
            return G instanceof Q ? G : new Q(function(F) {
                F(G)
            })
        }
        return new(Q || (Q = Promise))(function(G, F) {
            function I(J) {
                try {
                    W(Z.next(J))
                } catch (X) {
                    F(X)
                }
            }

            function Y(J) {
                try {
                    W(Z.throw(J))
                } catch (X) {
                    F(X)
                }
            }

            function W(J) {
                J.done ? G(J.value) : D(J.value).then(I, Y)
            }
            W((Z = Z.apply(A, B || [])).next())
        })
    };
    Object.defineProperty(Wy, "__esModule", {
        value: !0
    });
    Wy._isDomainFailure = Wy.NetworkFallbackResolver = void 0;
    var ck9 = dr0(),
        lk9 = $p(),
        pk9 = hW(),
        ci1 = MO(),
        lr0 = 604800000,
        ik9 = 14400000;
    class ir0 {
        constructor(A) {
            var B;
            this._fallbackInfo = null, this._errorBoundary = null, this._dnsQueryCooldowns = {}, this._networkOverrideFunc = (B = A.networkConfig) === null || B === void 0 ? void 0 : B.networkOverrideFunc
        }
        setErrorBoundary(A) {
            this._errorBoundary = A
        }
        tryBumpExpiryTime(A, B) {
            var Q;
            let Z = (Q = this._fallbackInfo) === null || Q === void 0 ? void 0 : Q[B.endpoint];
            if (!Z) return;
            Z.expiryTime = Date.now() + lr0, di1(A, Object.assign(Object.assign({}, this._fallbackInfo), {
                [B.endpoint]: Z
            }))
        }
        getActiveFallbackUrl(A, B) {
            var Q, Z;
            let D = this._fallbackInfo;
            if (D == null) D = (Q = nk9(A)) !== null && Q !== void 0 ? Q : {}, this._fallbackInfo = D;
            let G = D[B.endpoint];
            if (!G || Date.now() > ((Z = G.expiryTime) !== null && Z !== void 0 ? Z : 0)) return delete D[B.endpoint], this._fallbackInfo = D, di1(A, this._fallbackInfo), null;
            if (G.url) return G.url;
            return null
        }
        getFallbackFromProvided(A) {
            let B = pr0(A);
            if (B) return A.replace(B, "");
            return null
        }
        tryFetchUpdatedFallbackInfo(A, B, Q, Z) {
            var D, G;
            return cr0(this, void 0, void 0, function*() {
                try {
                    if (!nr0(Q, Z)) return !1;
                    let I = B.customUrl == null && B.fallbackUrls == null ? yield this._tryFetchFallbackUrlsFromNetwork(B): B.fallbackUrls, Y = this._pickNewFallbackUrl((D = this._fallbackInfo) === null || D === void 0 ? void 0 : D[B.endpoint], I);
                    if (!Y) return !1;
                    return this._updateFallbackInfoWithNewUrl(A, B.endpoint, Y), !0
                } catch (F) {
                    return (G = this._errorBoundary) === null || G === void 0 || G.logError("tryFetchUpdatedFallbackInfo", F), !1
                }
            })
        }
        _updateFallbackInfoWithNewUrl(A, B, Q) {
            var Z, D, G;
            let F = {
                    url: Q,
                    expiryTime: Date.now() + lr0,
                    previous: []
                },
                I = (Z = this._fallbackInfo) === null || Z === void 0 ? void 0 : Z[B];
            if (I) F.previous.push(...I.previous);
            if (F.previous.length > 10) F.previous = [];
            let Y = (G = (D = this._fallbackInfo) === null || D === void 0 ? void 0 : D[B]) === null || G === void 0 ? void 0 : G.url;
            if (Y != null) F.previous.push(Y);
            this._fallbackInfo = Object.assign(Object.assign({}, this._fallbackInfo), {
                [B]: F
            }), di1(A, this._fallbackInfo)
        }
        _tryFetchFallbackUrlsFromNetwork(A) {
            var B;
            return cr0(this, void 0, void 0, function*() {
                let Q = this._dnsQueryCooldowns[A.endpoint];
                if (Q && Date.now() < Q) return null;
                this._dnsQueryCooldowns[A.endpoint] = Date.now() + ik9;
                let Z = [],
                    D = yield ck9._fetchTxtRecords((B = this._networkOverrideFunc) !== null && B !== void 0 ? B : fetch), G = pr0(A.defaultUrl);
                for (let F of D) {
                    if (!F.startsWith(A.endpointDnsKey + "=")) continue;
                    let I = F.split("=");
                    if (I.length > 1) {
                        let Y = I[1];
                        if (Y.endsWith("/")) Y = Y.slice(0, -1);
                        Z.push(`https://${Y}${G}`)
                    }
                }
                return Z
            })
        }
        _pickNewFallbackUrl(A, B) {
            var Q;
            if (B == null) return null;
            let Z = new Set((Q = A === null || A === void 0 ? void 0 : A.previous) !== null && Q !== void 0 ? Q : []),
                D = A === null || A === void 0 ? void 0 : A.url,
                G = null;
            for (let F of B) {
                let I = F.endsWith("/") ? F.slice(0, -1) : F;
                if (!Z.has(F) && I !== D) {
                    G = I;
                    break
                }
            }
            return G
        }
    }
    Wy.NetworkFallbackResolver = ir0;

    function nr0(A, B) {
        var Q;
        let Z = (Q = A === null || A === void 0 ? void 0 : A.toLowerCase()) !== null && Q !== void 0 ? Q : "";
        return B || Z.includes("uncaught exception") || Z.includes("failed to fetch") || Z.includes("networkerror when attempting to fetch resource")
    }
    Wy._isDomainFailure = nr0;

    function ar0(A) {
        return `statsig.network_fallback.${lk9._DJB2(A)}`
    }

    function di1(A, B) {
        let Q = ar0(A);
        if (!B || Object.keys(B).length === 0) {
            ci1.Storage.removeItem(Q);
            return
        }
        ci1.Storage.setItem(Q, JSON.stringify(B))
    }

    function nk9(A) {
        let B = ar0(A),
            Q = ci1.Storage.getItem(B);
        if (!Q) return null;
        try {
            return JSON.parse(Q)
        } catch (Z) {
            return pk9.Log.error("Failed to parse FallbackInfo"), null
        }
    }

    function pr0(A) {
        try {
            return new URL(A).pathname
        } catch (B) {
            return null
        }
    }
});
var li1 = E((or0) => {
    Object.defineProperty(or0, "__esModule", {
        value: !0
    });
    or0.SDKFlags = void 0;
    var rr0 = {};
    or0.SDKFlags = {
        setFlags: (A, B) => {
            rr0[A] = B
        },
        get: (A, B) => {
            var Q, Z;
            return (Z = (Q = rr0[A]) === null || Q === void 0 ? void 0 : Q[B]) !== null && Z !== void 0 ? Z : !1
        }
    }
});
var tV1 = E((Go0) => {
    Object.defineProperty(Go0, "__esModule", {
        value: !0
    });
    Go0.StatsigSession = Go0.SessionID = void 0;
    var ak9 = cB1(),
        sk9 = hW(),
        Ao0 = MO(),
        Bo0 = lV1(),
        Qo0 = 1800000,
        Zo0 = 14400000,
        oV1 = {};
    Go0.SessionID = {
        get: (A) => {
            return Go0.StatsigSession.get(A).data.sessionID
        }
    };
    Go0.StatsigSession = {
        get: (A) => {
            if (oV1[A] == null) oV1[A] = rk9(A);
            let B = oV1[A];
            return tk9(B)
        },
        overrideInitialSessionID: (A, B) => {
            oV1[B] = ok9(A, B)
        }
    };

    function rk9(A) {
        let B = Q_9(A),
            Q = Date.now();
        if (!B) B = {
            sessionID: Bo0.getUUID(),
            startTime: Q,
            lastUpdate: Q
        };
        return {
            data: B,
            sdkKey: A
        }
    }

    function ok9(A, B) {
        let Q = Date.now();
        return {
            data: {
                sessionID: A,
                startTime: Q,
                lastUpdate: Q
            },
            sdkKey: B
        }
    }

    function tk9(A) {
        let B = Date.now(),
            Q = A.data;
        if (ek9(Q) || A_9(Q)) Q.sessionID = Bo0.getUUID(), Q.startTime = B;
        Q.lastUpdate = B, B_9(Q, A.sdkKey), clearTimeout(A.idleTimeoutID), clearTimeout(A.ageTimeoutID);
        let Z = B - Q.startTime,
            D = A.sdkKey;
        return A.idleTimeoutID = er0(D, Qo0), A.ageTimeoutID = er0(D, Zo0 - Z), A
    }

    function er0(A, B) {
        return setTimeout(() => {
            let Q = __STATSIG__ === null || __STATSIG__ === void 0 ? void 0 : __STATSIG__.instance(A);
            if (Q) Q.$emt({
                name: "session_expired"
            })
        }, B)
    }

    function ek9({
        lastUpdate: A
    }) {
        return Date.now() - A > Qo0
    }

    function A_9({
        startTime: A
    }) {
        return Date.now() - A > Zo0
    }

    function Do0(A) {
        return `statsig.session_id.${ak9._getStorageKey(A)}`
    }

    function B_9(A, B) {
        let Q = Do0(B);
        try {
            Ao0._setObjectInStorage(Q, A)
        } catch (Z) {
            sk9.Log.warn("Failed to save SessionID")
        }
    }

    function Q_9(A) {
        let B = Do0(A);
        return Ao0._getObjectFromStorage(B)
    }
});
var ii1 = E((Fo0) => {
    Object.defineProperty(Fo0, "__esModule", {
        value: !0
    });
    Fo0.ErrorTag = void 0;
    Fo0.ErrorTag = {
        NetworkError: "NetworkError"
    }
});
var zo0 = E((Pp) => {
    var Tp = Pp && Pp.__awaiter || function(A, B, Q, Z) {
        function D(G) {
            return G instanceof Q ? G : new Q(function(F) {
                F(G)
            })
        }
        return new(Q || (Q = Promise))(function(G, F) {
            function I(J) {
                try {
                    W(Z.next(J))
                } catch (X) {
                    F(X)
                }
            }

            function Y(J) {
                try {
                    W(Z.throw(J))
                } catch (X) {
                    F(X)
                }
            }

            function W(J) {
                J.done ? G(J.value) : D(J.value).then(I, Y)
            }
            W((Z = Z.apply(A, B || [])).next())
        })
    };
    Object.defineProperty(Pp, "__esModule", {
        value: !0
    });
    Pp.NetworkCore = void 0;
    Fh();
    var Yo0 = Fh(),
        ni1 = yV1(),
        Wh = hW(),
        Iw = lB1(),
        D_9 = sr0(),
        G_9 = li1(),
        Xo0 = rV1(),
        F_9 = Ih(),
        Vo0 = tV1(),
        I_9 = iV1(),
        Y_9 = ii1(),
        Ko0 = aB1(),
        W_9 = dV1(),
        J_9 = 1e4,
        X_9 = 500,
        V_9 = 30000,
        K_9 = 1000,
        Co0 = 50,
        C_9 = Co0 / K_9,
        H_9 = new Set([408, 500, 502, 503, 504, 522, 524, 599]);
    class Ho0 {
        constructor(A, B) {
            if (this._emitter = B, this._errorBoundary = null, this._timeout = J_9, this._netConfig = {}, this._options = {}, this._leakyBucket = {}, this._lastUsedInitUrl = null, A) this._options = A;
            if (this._options.networkConfig) this._netConfig = this._options.networkConfig;
            if (this._netConfig.networkTimeoutMs) this._timeout = this._netConfig.networkTimeoutMs;
            this._fallbackResolver = new D_9.NetworkFallbackResolver(this._options)
        }
        setErrorBoundary(A) {
            this._errorBoundary = A, this._errorBoundary.wrap(this), this._errorBoundary.wrap(this._fallbackResolver), this._fallbackResolver.setErrorBoundary(A)
        }
        isBeaconSupported() {
            return typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function"
        }
        getLastUsedInitUrlAndReset() {
            let A = this._lastUsedInitUrl;
            return this._lastUsedInitUrl = null, A
        }
        beacon(A) {
            return Tp(this, void 0, void 0, function*() {
                if (!Wo0(A)) return !1;
                let B = this._getInternalRequestArgs("POST", A);
                yield this._tryToCompressBody(B);
                let Q = yield this._getPopulatedURL(B), Z = navigator;
                return Z.sendBeacon.bind(Z)(Q, B.body)
            })
        }
        post(A) {
            return Tp(this, void 0, void 0, function*() {
                let B = this._getInternalRequestArgs("POST", A);
                return this._tryEncodeBody(B), yield this._tryToCompressBody(B), this._sendRequest(B)
            })
        }
        get(A) {
            let B = this._getInternalRequestArgs("GET", A);
            return this._sendRequest(B)
        }
        _sendRequest(A) {
            var B, Q, Z, D;
            return Tp(this, void 0, void 0, function*() {
                if (!Wo0(A)) return null;
                if (this._netConfig.preventAllNetworkTraffic) return null;
                let {
                    method: G,
                    body: F,
                    retries: I,
                    attempt: Y
                } = A, W = A.urlConfig.endpoint;
                if (this._isRateLimited(W)) return Wh.Log.warn(`Request to ${W} was blocked because you are making requests too frequently.`), null;
                let J = Y !== null && Y !== void 0 ? Y : 1,
                    X = typeof AbortController !== "undefined" ? new AbortController : null,
                    V = setTimeout(() => {
                        X === null || X === void 0 || X.abort(`Timeout of ${this._timeout}ms expired.`)
                    }, this._timeout),
                    K = yield this._getPopulatedURL(A), C = null, H = W_9._isUnloading();
                try {
                    let z = {
                        method: G,
                        body: F,
                        headers: Object.assign({}, A.headers),
                        signal: X === null || X === void 0 ? void 0 : X.signal,
                        priority: A.priority,
                        keepalive: H
                    };
                    w_9(A, J);
                    let $ = this._leakyBucket[W];
                    if ($) $.lastRequestTime = Date.now(), this._leakyBucket[W] = $;
                    if (C = yield((B = this._netConfig.networkOverrideFunc) !== null && B !== void 0 ? B : fetch)(K, z), clearTimeout(V), !C.ok) {
                        let R = yield C.text().catch(() => "No Text"), O = new Error(`NetworkError: ${K} ${R}`);
                        throw O.name = "NetworkError", O
                    }
                    let N = yield C.text();
                    return Jo0(A, C, J, N), this._fallbackResolver.tryBumpExpiryTime(A.sdkKey, A.urlConfig), {
                        body: N,
                        code: C.status
                    }
                } catch (z) {
                    let $ = E_9(X, z),
                        L = U_9(X);
                    if (Jo0(A, C, J, "", z), yield this._fallbackResolver.tryFetchUpdatedFallbackInfo(A.sdkKey, A.urlConfig, $, L)) A.fallbackUrl = this._fallbackResolver.getActiveFallbackUrl(A.sdkKey, A.urlConfig);
                    if (!I || J > I || !H_9.has((Q = C === null || C === void 0 ? void 0 : C.status) !== null && Q !== void 0 ? Q : 500)) {
                        (Z = this._emitter) === null || Z === void 0 || Z.call(this, {
                            name: "error",
                            error: z,
                            tag: Y_9.ErrorTag.NetworkError,
                            requestArgs: A
                        });
                        let R = `A networking error occurred during ${G} request to ${K}.`;
                        return Wh.Log.error(R, $, z), (D = this._errorBoundary) === null || D === void 0 || D.attachErrorIfNoneExists(R), null
                    }
                    return yield $_9(J), this._sendRequest(Object.assign(Object.assign({}, A), {
                        retries: I,
                        attempt: J + 1
                    }))
                }
            })
        }
        _isRateLimited(A) {
            var B;
            let Q = Date.now(),
                Z = (B = this._leakyBucket[A]) !== null && B !== void 0 ? B : {
                    count: 0,
                    lastRequestTime: Q
                },
                D = Q - Z.lastRequestTime,
                G = Math.floor(D * C_9);
            if (Z.count = Math.max(0, Z.count - G), Z.count >= Co0) return !0;
            return Z.count += 1, Z.lastRequestTime = Q, this._leakyBucket[A] = Z, !1
        }
        _getPopulatedURL(A) {
            var B;
            return Tp(this, void 0, void 0, function*() {
                let Q = (B = A.fallbackUrl) !== null && B !== void 0 ? B : A.urlConfig.getUrl();
                if (A.urlConfig.endpoint === Iw.Endpoint._initialize || A.urlConfig.endpoint === Iw.Endpoint._download_config_specs) this._lastUsedInitUrl = Q;
                let Z = Object.assign({
                        [Iw.NetworkParam.SdkKey]: A.sdkKey,
                        [Iw.NetworkParam.SdkType]: Xo0.SDKType._get(A.sdkKey),
                        [Iw.NetworkParam.SdkVersion]: Ko0.SDK_VERSION,
                        [Iw.NetworkParam.Time]: String(Date.now()),
                        [Iw.NetworkParam.SessionID]: Vo0.SessionID.get(A.sdkKey)
                    }, A.params),
                    D = Object.keys(Z).map((G) => {
                        return `${encodeURIComponent(G)}=${encodeURIComponent(Z[G])}`
                    }).join("&");
                return `${Q}${D?`?${D}`:""}`
            })
        }
        _tryEncodeBody(A) {
            var B;
            let Q = F_9._getWindowSafe(),
                Z = A.body;
            if (!A.isStatsigEncodable || this._options.disableStatsigEncoding || typeof Z !== "string" || Yo0._getStatsigGlobalFlag("no-encode") != null || !(Q === null || Q === void 0 ? void 0 : Q.btoa)) return;
            try {
                A.body = Q.btoa(Z).split("").reverse().join(""), A.params = Object.assign(Object.assign({}, (B = A.params) !== null && B !== void 0 ? B : {}), {
                    [Iw.NetworkParam.StatsigEncoded]: "1"
                })
            } catch (D) {
                Wh.Log.warn(`Request encoding failed for ${A.urlConfig.getUrl()}`, D)
            }
        }
        _tryToCompressBody(A) {
            var B;
            return Tp(this, void 0, void 0, function*() {
                let Q = A.body;
                if (!A.isCompressable || this._options.disableCompression || typeof Q !== "string" || G_9.SDKFlags.get(A.sdkKey, "enable_log_event_compression") !== !0 || Yo0._getStatsigGlobalFlag("no-compress") != null || typeof CompressionStream === "undefined" || typeof TextEncoder === "undefined") return;
                try {
                    let Z = new TextEncoder().encode(Q),
                        D = new CompressionStream("gzip"),
                        G = D.writable.getWriter();
                    G.write(Z).catch(Wh.Log.error), G.close().catch(Wh.Log.error);
                    let F = D.readable.getReader(),
                        I = [],
                        Y;
                    while (!(Y = yield F.read()).done) I.push(Y.value);
                    let W = I.reduce((V, K) => V + K.length, 0),
                        J = new Uint8Array(W),
                        X = 0;
                    for (let V of I) J.set(V, X), X += V.length;
                    A.body = J, A.params = Object.assign(Object.assign({}, (B = A.params) !== null && B !== void 0 ? B : {}), {
                        [Iw.NetworkParam.IsGzipped]: "1"
                    })
                } catch (Z) {
                    Wh.Log.warn(`Request compression failed for ${A.urlConfig.getUrl()}`, Z)
                }
            })
        }
        _getInternalRequestArgs(A, B) {
            let Q = this._fallbackResolver.getActiveFallbackUrl(B.sdkKey, B.urlConfig),
                Z = Object.assign(Object.assign({}, B), {
                    method: A,
                    fallbackUrl: Q
                });
            if ("data" in B) z_9(Z, B.data);
            return Z
        }
    }
    Pp.NetworkCore = Ho0;
    var Wo0 = (A) => {
            if (!A.sdkKey) return Wh.Log.warn("Unable to make request without an SDK key"), !1;
            return !0
        },
        z_9 = (A, B) => {
            let {
                sdkKey: Q,
                fallbackUrl: Z
            } = A, D = I_9.StableID.get(Q), G = Vo0.SessionID.get(Q), F = Xo0.SDKType._get(Q);
            A.body = JSON.stringify(Object.assign(Object.assign({}, B), {
                statsigMetadata: Object.assign(Object.assign({}, Ko0.StatsigMetadataProvider.get()), {
                    stableID: D,
                    sessionID: G,
                    sdkType: F,
                    fallbackUrl: Z
                })
            }))
        };

    function E_9(A, B) {
        if ((A === null || A === void 0 ? void 0 : A.signal.aborted) && typeof A.signal.reason === "string") return A.signal.reason;
        if (typeof B === "string") return B;
        if (B instanceof Error) return `${B.name}: ${B.message}`;
        return "Unknown Error"
    }

    function U_9(A) {
        return (A === null || A === void 0 ? void 0 : A.signal.aborted) && typeof A.signal.reason === "string" && A.signal.reason.includes("Timeout") || !1
    }

    function w_9(A, B) {
        if (A.urlConfig.endpoint !== Iw.Endpoint._initialize) return;
        ni1.Diagnostics._markInitNetworkReqStart(A.sdkKey, {
            attempt: B
        })
    }

    function Jo0(A, B, Q, Z, D) {
        if (A.urlConfig.endpoint !== Iw.Endpoint._initialize) return;
        ni1.Diagnostics._markInitNetworkReqEnd(A.sdkKey, ni1.Diagnostics._getDiagnosticsData(B, Q, Z, D))
    }

    function $_9(A) {
        return Tp(this, void 0, void 0, function*() {
            yield new Promise((B) => setTimeout(B, Math.min(X_9 * (A * A), V_9)))
        })
    }
});
var Uo0 = E((Eo0) => {
    Object.defineProperty(Eo0, "__esModule", {
        value: !0
    })
});
var $o0 = E((wo0) => {
    Object.defineProperty(wo0, "__esModule", {
        value: !0
    })
});
var No0 = E((Sp) => {
    var q_9 = Sp && Sp.__awaiter || function(A, B, Q, Z) {
        function D(G) {
            return G instanceof Q ? G : new Q(function(F) {
                F(G)
            })
        }
        return new(Q || (Q = Promise))(function(G, F) {
            function I(J) {
                try {
                    W(Z.next(J))
                } catch (X) {
                    F(X)
                }
            }

            function Y(J) {
                try {
                    W(Z.throw(J))
                } catch (X) {
                    F(X)
                }
            }

            function W(J) {
                J.done ? G(J.value) : D(J.value).then(I, Y)
            }
            W((Z = Z.apply(A, B || [])).next())
        })
    };
    Object.defineProperty(Sp, "__esModule", {
        value: !0
    });
    Sp.StatsigClientBase = void 0;
    Fh();
    var N_9 = Fh(),
        L_9 = ui1(),
        M_9 = vi1(),
        ai1 = hW(),
        R_9 = mi1(),
        O_9 = Ih(),
        T_9 = tV1(),
        eV1 = MO(),
        P_9 = 3000;
    class qo0 {
        constructor(A, B, Q, Z) {
            var D;
            this.loadingStatus = "Uninitialized", this._initializePromise = null, this._listeners = {};
            let G = this.$emt.bind(this);
            (Z === null || Z === void 0 ? void 0 : Z.logLevel) != null && (ai1.Log.level = Z.logLevel), (Z === null || Z === void 0 ? void 0 : Z.disableStorage) && eV1.Storage._setDisabled(!0), (Z === null || Z === void 0 ? void 0 : Z.initialSessionID) && T_9.StatsigSession.overrideInitialSessionID(Z.initialSessionID, A), (Z === null || Z === void 0 ? void 0 : Z.storageProvider) && eV1.Storage._setProvider(Z.storageProvider), this._sdkKey = A, this._options = Z !== null && Z !== void 0 ? Z : {}, this._memoCache = {}, this.overrideAdapter = (D = Z === null || Z === void 0 ? void 0 : Z.overrideAdapter) !== null && D !== void 0 ? D : null, this._logger = new M_9.EventLogger(A, G, Q, Z), this._errorBoundary = new L_9.ErrorBoundary(A, Z, G), this._errorBoundary.wrap(this), this._errorBoundary.wrap(B), this._errorBoundary.wrap(this._logger), Q.setErrorBoundary(this._errorBoundary), this.dataAdapter = B, this.dataAdapter.attach(A, Z), this.storageProvider = eV1.Storage, this._primeReadyRipcord(), S_9(A, this)
        }
        updateRuntimeOptions(A) {
            if (A.disableLogging != null) this._options.disableLogging = A.disableLogging, this._logger.setLoggingDisabled(A.disableLogging);
            if (A.disableStorage != null) this._options.disableStorage = A.disableStorage, eV1.Storage._setDisabled(A.disableStorage)
        }
        flush() {
            return this._logger.flush()
        }
        shutdown() {
            return q_9(this, void 0, void 0, function*() {
                this.$emt({
                    name: "pre_shutdown"
                }), this._setStatus("Uninitialized", null), this._initializePromise = null, yield this._logger.stop()
            })
        }
        on(A, B) {
            if (!this._listeners[A]) this._listeners[A] = [];
            this._listeners[A].push(B)
        }
        off(A, B) {
            if (this._listeners[A]) {
                let Q = this._listeners[A].indexOf(B);
                if (Q !== -1) this._listeners[A].splice(Q, 1)
            }
        }
        $on(A, B) {
            B.__isInternal = !0, this.on(A, B)
        }
        $emt(A) {
            var B;
            let Q = (Z) => {
                try {
                    Z(A)
                } catch (D) {
                    if (Z.__isInternal === !0) {
                        this._errorBoundary.logError(`__emit:${A.name}`, D);
                        return
                    }
                    ai1.Log.error("An error occurred in a StatsigClientEvent listener. This is not an issue with Statsig.", A)
                }
            };
            if (this._listeners[A.name]) this._listeners[A.name].forEach((Z) => Q(Z));
            (B = this._listeners["*"]) === null || B === void 0 || B.forEach(Q)
        }
        _setStatus(A, B) {
            this.loadingStatus = A, this._memoCache = {}, this.$emt({
                name: "values_updated",
                status: A,
                values: B
            })
        }
        _enqueueExposure(A, B, Q) {
            if ((Q === null || Q === void 0 ? void 0 : Q.disableExposureLog) === !0) {
                this._logger.incrementNonExposureCount(A);
                return
            }
            this._logger.enqueue(B)
        }
        _memoize(A, B) {
            return (Q, Z) => {
                if (this._options.disableEvaluationMemoization) return B(Q, Z);
                let D = R_9.createMemoKey(A, Q, Z);
                if (!D) return B(Q, Z);
                if (!(D in this._memoCache)) {
                    if (Object.keys(this._memoCache).length >= P_9) this._memoCache = {};
                    this._memoCache[D] = B(Q, Z)
                }
                return this._memoCache[D]
            }
        }
    }
    Sp.StatsigClientBase = qo0;

    function S_9(A, B) {
        var Q;
        if (O_9._isServerEnv()) return;
        let Z = N_9._getStatsigGlobal(),
            D = (Q = Z.instances) !== null && Q !== void 0 ? Q : {},
            G = B;
        if (D[A] != null) ai1.Log.warn("Creating multiple Statsig clients with the same SDK key can lead to unexpected behavior. Multi-instance support requires different SDK keys.");
        if (D[A] = G, !Z.firstInstance) Z.firstInstance = G;
        Z.instances = D, __STATSIG__ = Z
    }
});
var Ro0 = E((Lo0) => {
    Object.defineProperty(Lo0, "__esModule", {
        value: !0
    });
    Lo0.DataAdapterCachePrefix = void 0;
    Lo0.DataAdapterCachePrefix = "statsig.cached"
});
var To0 = E((Oo0) => {
    Object.defineProperty(Oo0, "__esModule", {
        value: !0
    })
});
var So0 = E((Po0) => {
    Object.defineProperty(Po0, "__esModule", {
        value: !0
    })
});
var _o0 = E((yo0) => {
    Object.defineProperty(yo0, "__esModule", {
        value: !0
    });
    yo0._makeTypedGet = yo0._mergeOverride = yo0._makeLayer = yo0._makeExperiment = yo0._makeDynamicConfig = yo0._makeFeatureGate = void 0;
    var j_9 = hW(),
        y_9 = kV1(),
        k_9 = "default";

    function si1(A, B, Q, Z) {
        var D;
        return {
            name: A,
            details: B,
            ruleID: (D = Q === null || Q === void 0 ? void 0 : Q.rule_id) !== null && D !== void 0 ? D : k_9,
            __evaluation: Q,
            value: Z
        }
    }

    function __9(A, B, Q) {
        return si1(A, B, Q, (Q === null || Q === void 0 ? void 0 : Q.value) === !0)
    }
    yo0._makeFeatureGate = __9;

    function jo0(A, B, Q) {
        var Z;
        let D = (Z = Q === null || Q === void 0 ? void 0 : Q.value) !== null && Z !== void 0 ? Z : {};
        return Object.assign(Object.assign({}, si1(A, B, Q, D)), {
            get: AK1(A, Q === null || Q === void 0 ? void 0 : Q.value)
        })
    }
    yo0._makeDynamicConfig = jo0;

    function x_9(A, B, Q) {
        var Z;
        let D = jo0(A, B, Q);
        return Object.assign(Object.assign({}, D), {
            groupName: (Z = Q === null || Q === void 0 ? void 0 : Q.group_name) !== null && Z !== void 0 ? Z : null
        })
    }
    yo0._makeExperiment = x_9;

    function v_9(A, B, Q, Z) {
        var D, G;
        return Object.assign(Object.assign({}, si1(A, B, Q, void 0)), {
            get: AK1(A, Q === null || Q === void 0 ? void 0 : Q.value, Z),
            groupName: (D = Q === null || Q === void 0 ? void 0 : Q.group_name) !== null && D !== void 0 ? D : null,
            __value: (G = Q === null || Q === void 0 ? void 0 : Q.value) !== null && G !== void 0 ? G : {}
        })
    }
    yo0._makeLayer = v_9;

    function b_9(A, B, Q, Z) {
        return Object.assign(Object.assign(Object.assign({}, A), B), {
            get: AK1(A.name, Q, Z)
        })
    }
    yo0._mergeOverride = b_9;

    function AK1(A, B, Q) {
        return (Z, D) => {
            var G;
            let F = (G = B === null || B === void 0 ? void 0 : B[Z]) !== null && G !== void 0 ? G : null;
            if (F == null) return D !== null && D !== void 0 ? D : null;
            if (D != null && !y_9._isTypeMatch(F, D)) return j_9.Log.warn(`Parameter type mismatch. '${A}.${Z}' was found to be type '${typeof F}' but fallback/return type is '${typeof D}'. See https://docs.statsig.com/client/javascript-sdk/#typed-getters`), D !== null && D !== void 0 ? D : null;
            return Q === null || Q === void 0 || Q(Z), F
        }
    }
    yo0._makeTypedGet = AK1
});
var vo0 = E((xo0) => {
    Object.defineProperty(xo0, "__esModule", {
        value: !0
    })
});
var ho0 = E((bo0) => {
    Object.defineProperty(bo0, "__esModule", {
        value: !0
    });
    bo0.UPDATE_DETAIL_ERROR_MESSAGES = bo0.createUpdateDetails = void 0;
    var d_9 = (A, B, Q, Z, D, G) => {
        return {
            duration: Q,
            source: B,
            success: A,
            error: Z,
            sourceUrl: D,
            warnings: G
        }
    };
    bo0.createUpdateDetails = d_9;
    bo0.UPDATE_DETAIL_ERROR_MESSAGES = {
        NO_NETWORK_DATA: "No data was returned from the network. This may be due to a network timeout if a timeout value was specified in the options or ad blocker error."
    }
});
var Jy = E((p9) => {
    var l_9 = p9 && p9.__createBinding || (Object.create ? function(A, B, Q, Z) {
            if (Z === void 0) Z = Q;
            var D = Object.getOwnPropertyDescriptor(B, Q);
            if (!D || ("get" in D ? !B.__esModule : D.writable || D.configurable)) D = {
                enumerable: !0,
                get: function() {
                    return B[Q]
                }
            };
            Object.defineProperty(A, Z, D)
        } : function(A, B, Q, Z) {
            if (Z === void 0) Z = Q;
            A[Z] = B[Q]
        }),
        f4 = p9 && p9.__exportStar || function(A, B) {
            for (var Q in A)
                if (Q !== "default" && !Object.prototype.hasOwnProperty.call(B, Q)) l_9(B, A, Q)
        };
    Object.defineProperty(p9, "__esModule", {
        value: !0
    });
    p9.Storage = p9.Log = p9.EventLogger = p9.Diagnostics = void 0;
    Fh();
    var p_9 = yV1();
    Object.defineProperty(p9, "Diagnostics", {
        enumerable: !0,
        get: function() {
            return p_9.Diagnostics
        }
    });
    var i_9 = vi1();
    Object.defineProperty(p9, "EventLogger", {
        enumerable: !0,
        get: function() {
            return i_9.EventLogger
        }
    });
    var go0 = hW();
    Object.defineProperty(p9, "Log", {
        enumerable: !0,
        get: function() {
            return go0.Log
        }
    });
    var n_9 = aB1(),
        a_9 = MO();
    Object.defineProperty(p9, "Storage", {
        enumerable: !0,
        get: function() {
            return a_9.Storage
        }
    });
    f4(Fh(), p9);
    f4(cB1(), p9);
    f4(Yr0(), p9);
    f4(Rr0(), p9);
    f4(yV1(), p9);
    f4(Tr0(), p9);
    f4(ui1(), p9);
    f4(vr0(), p9);
    f4(fr0(), p9);
    f4($p(), p9);
    f4(gr0(), p9);
    f4(hW(), p9);
    f4(mi1(), p9);
    f4(lB1(), p9);
    f4(zo0(), p9);
    f4(Uo0(), p9);
    f4($o0(), p9);
    f4(Ih(), p9);
    f4(rV1(), p9);
    f4(tV1(), p9);
    f4(iV1(), p9);
    f4(No0(), p9);
    f4(ii1(), p9);
    f4(Ro0(), p9);
    f4(Ti1(), p9);
    f4(aB1(), p9);
    f4(To0(), p9);
    f4(So0(), p9);
    f4(_o0(), p9);
    f4(vo0(), p9);
    f4(fi1(), p9);
    f4(MO(), p9);
    f4(hi1(), p9);
    f4(kV1(), p9);
    f4(ji1(), p9);
    f4(lV1(), p9);
    f4(dV1(), p9);
    f4(ho0(), p9);
    f4(li1(), p9);
    __STATSIG__ = Object.assign(Object.assign({}, __STATSIG__ !== null && __STATSIG__ !== void 0 ? __STATSIG__ : {}), {
        Log: go0.Log,
        SDK_VERSION: n_9.SDK_VERSION
    })
});
var do0 = E((mo0) => {
    Object.defineProperty(mo0, "__esModule", {
        value: !0
    });
    var Jh = Jy();
    class uo0 {
        constructor(A) {
            this._sdkKey = A, this._rawValues = null, this._values = null, this._source = "Uninitialized", this._lcut = 0, this._receivedAt = 0, this._bootstrapMetadata = null, this._warnings = new Set
        }
        reset() {
            this._values = null, this._rawValues = null, this._source = "Loading", this._lcut = 0, this._receivedAt = 0, this._bootstrapMetadata = null
        }
        finalize() {
            if (this._values) return;
            this._source = "NoValues"
        }
        getValues() {
            return this._rawValues ? Jh._typedJsonParse(this._rawValues, "has_updates", "EvaluationStoreValues") : null
        }
        setValues(A, B) {
            var Q;
            if (!A) return !1;
            let Z = Jh._typedJsonParse(A.data, "has_updates", "EvaluationResponse");
            if (Z == null) return !1;
            if (this._source = A.source, (Z === null || Z === void 0 ? void 0 : Z.has_updates) !== !0) return !0;
            if (this._rawValues = A.data, this._lcut = Z.time, this._receivedAt = A.receivedAt, this._values = Z, this._bootstrapMetadata = this._extractBootstrapMetadata(A.source, Z), A.source && Z.user) this._setWarningState(B, Z);
            return Jh.SDKFlags.setFlags(this._sdkKey, (Q = Z.sdk_flags) !== null && Q !== void 0 ? Q : {}), !0
        }
        getWarnings() {
            if (this._warnings.size === 0) return;
            return Array.from(this._warnings)
        }
        getGate(A) {
            var B;
            return this._getDetailedStoreResult((B = this._values) === null || B === void 0 ? void 0 : B.feature_gates, A)
        }
        getConfig(A) {
            var B;
            return this._getDetailedStoreResult((B = this._values) === null || B === void 0 ? void 0 : B.dynamic_configs, A)
        }
        getLayer(A) {
            var B;
            return this._getDetailedStoreResult((B = this._values) === null || B === void 0 ? void 0 : B.layer_configs, A)
        }
        getParamStore(A) {
            var B;
            return this._getDetailedStoreResult((B = this._values) === null || B === void 0 ? void 0 : B.param_stores, A)
        }
        getSource() {
            return this._source
        }
        getExposureMapping() {
            var A;
            return (A = this._values) === null || A === void 0 ? void 0 : A.exposures
        }
        _extractBootstrapMetadata(A, B) {
            if (A !== "Bootstrap") return null;
            let Q = {};
            if (B.user) Q.user = B.user;
            if (B.sdkInfo) Q.generatorSDKInfo = B.sdkInfo;
            return Q.lcut = B.time, Q
        }
        _getDetailedStoreResult(A, B) {
            let Q = null;
            if (A) Q = A[B] ? A[B] : A[Jh._DJB2(B)];
            return {
                result: Q,
                details: this._getDetails(Q == null)
            }
        }
        _setWarningState(A, B) {
            var Q;
            let Z = Jh.StableID.get(this._sdkKey);
            if (((Q = A.customIDs) === null || Q === void 0 ? void 0 : Q.stableID) !== Z) {
                this._warnings.add("StableIDMismatch");
                return
            }
            if ("user" in B) {
                let D = B.user;
                if (Jh._getFullUserHash(A) !== Jh._getFullUserHash(D)) this._warnings.add("PartialUserMatch")
            }
        }
        getCurrentSourceDetails() {
            if (this._source === "Uninitialized" || this._source === "NoValues") return {
                reason: this._source
            };
            let A = {
                reason: this._source,
                lcut: this._lcut,
                receivedAt: this._receivedAt
            };
            if (this._warnings.size > 0) A.warnings = Array.from(this._warnings);
            return A
        }
        _getDetails(A) {
            var B, Q;
            let Z = this.getCurrentSourceDetails(),
                D = Z.reason,
                G = (B = Z.warnings) !== null && B !== void 0 ? B : [];
            if (this._source === "Bootstrap" && G.length > 0) D = D + G[0];
            if (D !== "Uninitialized" && D !== "NoValues") D = `${D}:${A?"Unrecognized":"Recognized"}`;
            let F = this._source === "Bootstrap" ? (Q = this._bootstrapMetadata) !== null && Q !== void 0 ? Q : void 0 : void 0;
            if (F) Z.bootstrapMetadata = F;
            return Object.assign(Object.assign({}, Z), {
                reason: D
            })
        }
    }
    mo0.default = uo0
});
var io0 = E((lo0) => {
    Object.defineProperty(lo0, "__esModule", {
        value: !0
    });
    lo0._resolveDeltasResponse = void 0;
    var co0 = Jy(),
        r_9 = 2;

    function o_9(A, B) {
        let Q = co0._typedJsonParse(B, "checksum", "DeltasEvaluationResponse");
        if (!Q) return {
            hadBadDeltaChecksum: !0
        };
        let Z = t_9(A, Q),
            D = e_9(Z),
            G = co0._DJB2Object({
                feature_gates: D.feature_gates,
                dynamic_configs: D.dynamic_configs,
                layer_configs: D.layer_configs
            }, r_9);
        if (G !== Q.checksumV2) return {
            hadBadDeltaChecksum: !0,
            badChecksum: G,
            badMergedConfigs: D,
            badFullResponse: Q.deltas_full_response
        };
        return JSON.stringify(D)
    }
    lo0._resolveDeltasResponse = o_9;

    function t_9(A, B) {
        return Object.assign(Object.assign(Object.assign({}, A), B), {
            feature_gates: Object.assign(Object.assign({}, A.feature_gates), B.feature_gates),
            layer_configs: Object.assign(Object.assign({}, A.layer_configs), B.layer_configs),
            dynamic_configs: Object.assign(Object.assign({}, A.dynamic_configs), B.dynamic_configs)
        })
    }

    function e_9(A) {
        let B = A;
        return ri1(A.deleted_gates, B.feature_gates), delete B.deleted_gates, ri1(A.deleted_configs, B.dynamic_configs), delete B.deleted_configs, ri1(A.deleted_layers, B.layer_configs), delete B.deleted_layers, B
    }

    function ri1(A, B) {
        A === null || A === void 0 || A.forEach((Q) => {
            delete B[Q]
        })
    }
});
var oi1 = E((sB1) => {
    var no0 = sB1 && sB1.__awaiter || function(A, B, Q, Z) {
        function D(G) {
            return G instanceof Q ? G : new Q(function(F) {
                F(G)
            })
        }
        return new(Q || (Q = Promise))(function(G, F) {
            function I(J) {
                try {
                    W(Z.next(J))
                } catch (X) {
                    F(X)
                }
            }

            function Y(J) {
                try {
                    W(Z.throw(J))
                } catch (X) {
                    F(X)
                }
            }

            function W(J) {
                J.done ? G(J.value) : D(J.value).then(I, Y)
            }
            W((Z = Z.apply(A, B || [])).next())
        })
    };
    Object.defineProperty(sB1, "__esModule", {
        value: !0
    });
    var BK1 = Jy(),
        Ax9 = io0();
    class ao0 extends BK1.NetworkCore {
        constructor(A, B) {
            super(A, B);
            let Q = A === null || A === void 0 ? void 0 : A.networkConfig;
            this._initializeUrlConfig = new BK1.UrlConfiguration(BK1.Endpoint._initialize, Q === null || Q === void 0 ? void 0 : Q.initializeUrl, Q === null || Q === void 0 ? void 0 : Q.api, Q === null || Q === void 0 ? void 0 : Q.initializeFallbackUrls)
        }
        fetchEvaluations(A, B, Q, Z, D) {
            return no0(this, void 0, void 0, function*() {
                let G = B ? BK1._typedJsonParse(B, "has_updates", "InitializeResponse") : null,
                    F = {
                        user: Z,
                        hash: "djb2",
                        deltasResponseRequested: !1,
                        full_checksum: null
                    };
                if (G === null || G === void 0 ? void 0 : G.has_updates) F = Object.assign(Object.assign({}, F), {
                    sinceTime: D ? G.time : 0,
                    previousDerivedFields: "derived_fields" in G && D ? G.derived_fields : {},
                    deltasResponseRequested: !0,
                    full_checksum: G.full_checksum
                });
                return this._fetchEvaluations(A, G, F, Q)
            })
        }
        _fetchEvaluations(A, B, Q, Z) {
            var D, G;
            return no0(this, void 0, void 0, function*() {
                let F = yield this.post({
                    sdkKey: A,
                    urlConfig: this._initializeUrlConfig,
                    data: Q,
                    retries: 2,
                    isStatsigEncodable: !0,
                    priority: Z
                });
                if ((F === null || F === void 0 ? void 0 : F.code) === 204) return '{"has_updates": false}';
                if ((F === null || F === void 0 ? void 0 : F.code) !== 200) return (D = F === null || F === void 0 ? void 0 : F.body) !== null && D !== void 0 ? D : null;
                if ((B === null || B === void 0 ? void 0 : B.has_updates) !== !0 || ((G = F.body) === null || G === void 0 ? void 0 : G.includes('"is_delta":true')) !== !0 || Q.deltasResponseRequested !== !0) return F.body;
                let I = Ax9._resolveDeltasResponse(B, F.body);
                if (typeof I === "string") return I;
                return this._fetchEvaluations(A, B, Object.assign(Object.assign(Object.assign({}, Q), I), {
                    deltasResponseRequested: !1
                }), Z)
            })
        }
    }
    sB1.default = ao0
});
var to0 = E((ro0) => {
    Object.defineProperty(ro0, "__esModule", {
        value: !0
    });
    ro0._makeParamStoreGetter = void 0;
    var so0 = Jy(),
        QK1 = {
            disableExposureLog: !0
        };

    function ZK1(A) {
        return A == null || A.disableExposureLog === !1
    }

    function ti1(A, B) {
        return B != null && !so0._isTypeMatch(A, B)
    }

    function Bx9(A, B) {
        return A.value
    }

    function Qx9(A, B, Q) {
        if (A.getFeatureGate(B.gate_name, ZK1(Q) ? void 0 : QK1).value) return B.pass_value;
        return B.fail_value
    }

    function Zx9(A, B, Q, Z) {
        let G = A.getDynamicConfig(B.config_name, QK1).get(B.param_name);
        if (ti1(G, Q)) return Q;
        if (ZK1(Z)) A.getDynamicConfig(B.config_name);
        return G
    }

    function Dx9(A, B, Q, Z) {
        let G = A.getExperiment(B.experiment_name, QK1).get(B.param_name);
        if (ti1(G, Q)) return Q;
        if (ZK1(Z)) A.getExperiment(B.experiment_name);
        return G
    }

    function Gx9(A, B, Q, Z) {
        let G = A.getLayer(B.layer_name, QK1).get(B.param_name);
        if (ti1(G, Q)) return Q;
        if (ZK1(Z)) A.getLayer(B.layer_name).get(B.param_name);
        return G
    }

    function Fx9(A, B, Q) {
        return (Z, D) => {
            if (B == null) return D;
            let G = B[Z];
            if (G == null || D != null && so0._typeOf(D) !== G.param_type) return D;
            switch (G.ref_type) {
                case "static":
                    return Bx9(G, Q);
                case "gate":
                    return Qx9(A, G, Q);
                case "dynamic_config":
                    return Zx9(A, G, D, Q);
                case "experiment":
                    return Dx9(A, G, D, Q);
                case "layer":
                    return Gx9(A, G, D, Q);
                default:
                    return D
            }
        }
    }
    ro0._makeParamStoreGetter = Fx9
});
var At0 = E((jp) => {
    var Ix9 = jp && jp.__awaiter || function(A, B, Q, Z) {
        function D(G) {
            return G instanceof Q ? G : new Q(function(F) {
                F(G)
            })
        }
        return new(Q || (Q = Promise))(function(G, F) {
            function I(J) {
                try {
                    W(Z.next(J))
                } catch (X) {
                    F(X)
                }
            }

            function Y(J) {
                try {
                    W(Z.throw(J))
                } catch (X) {
                    F(X)
                }
            }

            function W(J) {
                J.done ? G(J.value) : D(J.value).then(I, Y)
            }
            W((Z = Z.apply(A, B || [])).next())
        })
    };
    Object.defineProperty(jp, "__esModule", {
        value: !0
    });
    jp.StatsigEvaluationsDataAdapter = void 0;
    var Xh = Jy(),
        Yx9 = oi1();
    class eo0 extends Xh.DataAdapterCore {
        constructor() {
            super("EvaluationsDataAdapter", "evaluations");
            this._network = null, this._options = null
        }
        attach(A, B) {
            super.attach(A, B), this._network = new Yx9.default(B !== null && B !== void 0 ? B : {})
        }
        getDataAsync(A, B, Q) {
            return this._getDataAsyncImpl(A, Xh._normalizeUser(B, this._options), Q)
        }
        prefetchData(A, B) {
            return this._prefetchDataImpl(A, B)
        }
        setData(A) {
            let B = Xh._typedJsonParse(A, "has_updates", "data");
            if (B && "user" in B) super.setData(A, B.user);
            else Xh.Log.error("StatsigUser not found. You may be using an older server SDK version. Please upgrade your SDK or use setDataLegacy.")
        }
        setDataLegacy(A, B) {
            super.setData(A, B)
        }
        _fetchFromNetwork(A, B, Q, Z) {
            var D;
            return Ix9(this, void 0, void 0, function*() {
                let G = yield(D = this._network) === null || D === void 0 ? void 0 : D.fetchEvaluations(this._getSdkKey(), A, Q === null || Q === void 0 ? void 0 : Q.priority, B, Z);
                return G !== null && G !== void 0 ? G : null
            })
        }
        _getCacheKey(A) {
            var B;
            let Q = Xh._getStorageKey(this._getSdkKey(), A, (B = this._options) === null || B === void 0 ? void 0 : B.customUserCacheKeyFunc);
            return `${Xh.DataAdapterCachePrefix}.${this._cacheSuffix}.${Q}`
        }
        _isCachedResultValidFor204(A, B) {
            return A.fullUserHash != null && A.fullUserHash === Xh._getFullUserHash(B)
        }
    }
    jp.StatsigEvaluationsDataAdapter = eo0
});
var Qt0 = E((rB1) => {
    var ei1 = rB1 && rB1.__awaiter || function(A, B, Q, Z) {
        function D(G) {
            return G instanceof Q ? G : new Q(function(F) {
                F(G)
            })
        }
        return new(Q || (Q = Promise))(function(G, F) {
            function I(J) {
                try {
                    W(Z.next(J))
                } catch (X) {
                    F(X)
                }
            }

            function Y(J) {
                try {
                    W(Z.throw(J))
                } catch (X) {
                    F(X)
                }
            }

            function W(J) {
                J.done ? G(J.value) : D(J.value).then(I, Y)
            }
            W((Z = Z.apply(A, B || [])).next())
        })
    };
    Object.defineProperty(rB1, "__esModule", {
        value: !0
    });
    var r4 = Jy(),
        Wx9 = do0(),
        Jx9 = oi1(),
        Bt0 = to0(),
        Xx9 = At0();
    class DK1 extends r4.StatsigClientBase {
        static instance(A) {
            let B = r4._getStatsigGlobal().instance(A);
            if (B instanceof DK1) return B;
            return r4.Log.warn(r4._isServerEnv() ? "StatsigClient.instance is not supported in server environments" : "Unable to find StatsigClient instance"), new DK1(A !== null && A !== void 0 ? A : "", {})
        }
        constructor(A, B, Q = null) {
            var Z, D;
            r4.SDKType._setClientType(A, "javascript-client");
            let G = new Jx9.default(Q, (I) => {
                this.$emt(I)
            });
            super(A, (Z = Q === null || Q === void 0 ? void 0 : Q.dataAdapter) !== null && Z !== void 0 ? Z : new Xx9.StatsigEvaluationsDataAdapter, G, Q);
            this.getFeatureGate = this._memoize(r4.MemoPrefix._gate, this._getFeatureGateImpl.bind(this)), this.getDynamicConfig = this._memoize(r4.MemoPrefix._dynamicConfig, this._getDynamicConfigImpl.bind(this)), this.getExperiment = this._memoize(r4.MemoPrefix._experiment, this._getExperimentImpl.bind(this)), this.getLayer = this._memoize(r4.MemoPrefix._layer, this._getLayerImpl.bind(this)), this.getParameterStore = this._memoize(r4.MemoPrefix._paramStore, this._getParameterStoreImpl.bind(this)), this._store = new Wx9.default(A), this._network = G, this._user = this._configureUser(B, Q);
            let F = (D = Q === null || Q === void 0 ? void 0 : Q.plugins) !== null && D !== void 0 ? D : [];
            for (let I of F) I.bind(this)
        }
        initializeSync(A) {
            var B;
            if (this.loadingStatus !== "Uninitialized") return r4.createUpdateDetails(!0, this._store.getSource(), -1, null, null, ["MultipleInitializations", ...(B = this._store.getWarnings()) !== null && B !== void 0 ? B : []]);
            return this._logger.start(), this.updateUserSync(this._user, A)
        }
        initializeAsync(A) {
            return ei1(this, void 0, void 0, function*() {
                if (this._initializePromise) return this._initializePromise;
                return this._initializePromise = this._initializeAsyncImpl(A), this._initializePromise
            })
        }
        updateUserSync(A, B) {
            var Q;
            let Z = performance.now(),
                D = [...(Q = this._store.getWarnings()) !== null && Q !== void 0 ? Q : []];
            this._resetForUser(A);
            let G = this.dataAdapter.getDataSync(this._user);
            if (G == null) D.push("NoCachedValues");
            this._store.setValues(G, this._user), this._finalizeUpdate(G);
            let F = B === null || B === void 0 ? void 0 : B.disableBackgroundCacheRefresh;
            if (F === !0 || F == null && (G === null || G === void 0 ? void 0 : G.source) === "Bootstrap") return r4.createUpdateDetails(!0, this._store.getSource(), performance.now() - Z, this._errorBoundary.getLastSeenErrorAndReset(), this._network.getLastUsedInitUrlAndReset(), D);
            return this._runPostUpdate(G !== null && G !== void 0 ? G : null, this._user), r4.createUpdateDetails(!0, this._store.getSource(), performance.now() - Z, this._errorBoundary.getLastSeenErrorAndReset(), this._network.getLastUsedInitUrlAndReset(), D)
        }
        updateUserAsync(A, B) {
            return ei1(this, void 0, void 0, function*() {
                this._resetForUser(A);
                let Q = this._user;
                r4.Diagnostics._markInitOverallStart(this._sdkKey);
                let Z = this.dataAdapter.getDataSync(Q);
                if (this._store.setValues(Z, this._user), this._setStatus("Loading", Z), Z = yield this.dataAdapter.getDataAsync(Z, Q, B), Q !== this._user) return r4.createUpdateDetails(!1, this._store.getSource(), -1, new Error("User changed during update"), this._network.getLastUsedInitUrlAndReset());
                let D = !1;
                if (Z != null) r4.Diagnostics._markInitProcessStart(this._sdkKey), D = this._store.setValues(Z, this._user), r4.Diagnostics._markInitProcessEnd(this._sdkKey, {
                    success: D
                });
                if (this._finalizeUpdate(Z), !D) this._errorBoundary.attachErrorIfNoneExists(r4.UPDATE_DETAIL_ERROR_MESSAGES.NO_NETWORK_DATA), this.$emt({
                    name: "initialization_failure"
                });
                r4.Diagnostics._markInitOverallEnd(this._sdkKey, D, this._store.getCurrentSourceDetails());
                let G = r4.Diagnostics._enqueueDiagnosticsEvent(this._user, this._logger, this._sdkKey, this._options);
                return r4.createUpdateDetails(D, this._store.getSource(), G, this._errorBoundary.getLastSeenErrorAndReset(), this._network.getLastUsedInitUrlAndReset(), this._store.getWarnings())
            })
        }
        getContext() {
            return {
                sdkKey: this._sdkKey,
                options: this._options,
                values: this._store.getValues(),
                user: JSON.parse(JSON.stringify(this._user)),
                errorBoundary: this._errorBoundary,
                session: r4.StatsigSession.get(this._sdkKey),
                stableID: r4.StableID.get(this._sdkKey)
            }
        }
        checkGate(A, B) {
            return this.getFeatureGate(A, B).value
        }
        logEvent(A, B, Q) {
            let Z = typeof A === "string" ? {
                eventName: A,
                value: B,
                metadata: Q
            } : A;
            this._logger.enqueue(Object.assign(Object.assign({}, Z), {
                user: this._user,
                time: Date.now()
            }))
        }
        _primeReadyRipcord() {
            this.$on("error", () => {
                this.loadingStatus === "Loading" && this._finalizeUpdate(null)
            })
        }
        _initializeAsyncImpl(A) {
            return ei1(this, void 0, void 0, function*() {
                if (!r4.Storage.isReady()) yield r4.Storage.isReadyResolver();
                return this._logger.start(), this.updateUserAsync(this._user, A)
            })
        }
        _finalizeUpdate(A) {
            this._store.finalize(), this._setStatus("Ready", A)
        }
        _runPostUpdate(A, B) {
            this.dataAdapter.getDataAsync(A, B, {
                priority: "low"
            }).catch((Q) => {
                r4.Log.error("An error occurred after update.", Q)
            })
        }
        _resetForUser(A) {
            this._logger.reset(), this._store.reset(), this._user = this._configureUser(A, this._options)
        }
        _configureUser(A, B) {
            var Q;
            let Z = r4._normalizeUser(A, B),
                D = (Q = Z.customIDs) === null || Q === void 0 ? void 0 : Q.stableID;
            if (D) r4.StableID.setOverride(D, this._sdkKey);
            return Z
        }
        _getFeatureGateImpl(A, B) {
            var Q, Z;
            let {
                result: D,
                details: G
            } = this._store.getGate(A), F = r4._makeFeatureGate(A, G, D), I = (Z = (Q = this.overrideAdapter) === null || Q === void 0 ? void 0 : Q.getGateOverride) === null || Z === void 0 ? void 0 : Z.call(Q, F, this._user, B), Y = I !== null && I !== void 0 ? I : F;
            return this._enqueueExposure(A, r4._createGateExposure(this._user, Y, this._store.getExposureMapping()), B), this.$emt({
                name: "gate_evaluation",
                gate: Y
            }), Y
        }
        _getDynamicConfigImpl(A, B) {
            var Q, Z;
            let {
                result: D,
                details: G
            } = this._store.getConfig(A), F = r4._makeDynamicConfig(A, G, D), I = (Z = (Q = this.overrideAdapter) === null || Q === void 0 ? void 0 : Q.getDynamicConfigOverride) === null || Z === void 0 ? void 0 : Z.call(Q, F, this._user, B), Y = I !== null && I !== void 0 ? I : F;
            return this._enqueueExposure(A, r4._createConfigExposure(this._user, Y, this._store.getExposureMapping()), B), this.$emt({
                name: "dynamic_config_evaluation",
                dynamicConfig: Y
            }), Y
        }
        _getExperimentImpl(A, B) {
            var Q, Z, D, G;
            let {
                result: F,
                details: I
            } = this._store.getConfig(A), Y = r4._makeExperiment(A, I, F);
            if (Y.__evaluation != null) Y.__evaluation.secondary_exposures = r4._mapExposures((Z = (Q = Y.__evaluation) === null || Q === void 0 ? void 0 : Q.secondary_exposures) !== null && Z !== void 0 ? Z : [], this._store.getExposureMapping());
            let W = (G = (D = this.overrideAdapter) === null || D === void 0 ? void 0 : D.getExperimentOverride) === null || G === void 0 ? void 0 : G.call(D, Y, this._user, B),
                J = W !== null && W !== void 0 ? W : Y;
            return this._enqueueExposure(A, r4._createConfigExposure(this._user, J, this._store.getExposureMapping()), B), this.$emt({
                name: "experiment_evaluation",
                experiment: J
            }), J
        }
        _getLayerImpl(A, B) {
            var Q, Z, D;
            let {
                result: G,
                details: F
            } = this._store.getLayer(A), I = r4._makeLayer(A, F, G), Y = (Z = (Q = this.overrideAdapter) === null || Q === void 0 ? void 0 : Q.getLayerOverride) === null || Z === void 0 ? void 0 : Z.call(Q, I, this._user, B);
            if (B === null || B === void 0 ? void 0 : B.disableExposureLog) this._logger.incrementNonExposureCount(A);
            let W = r4._mergeOverride(I, Y, (D = Y === null || Y === void 0 ? void 0 : Y.__value) !== null && D !== void 0 ? D : I.__value, (J) => {
                if (B === null || B === void 0 ? void 0 : B.disableExposureLog) return;
                this._enqueueExposure(A, r4._createLayerParameterExposure(this._user, W, J, this._store.getExposureMapping()), B)
            });
            return this.$emt({
                name: "layer_evaluation",
                layer: W
            }), W
        }
        _getParameterStoreImpl(A, B) {
            var Q, Z;
            let {
                result: D,
                details: G
            } = this._store.getParamStore(A);
            this._logger.incrementNonExposureCount(A);
            let F = {
                    name: A,
                    details: G,
                    __configuration: D,
                    get: Bt0._makeParamStoreGetter(this, D, B)
                },
                I = (Z = (Q = this.overrideAdapter) === null || Q === void 0 ? void 0 : Q.getParamStoreOverride) === null || Z === void 0 ? void 0 : Z.call(Q, F, B);
            if (I != null) F.__configuration = I.config, F.details = I.details, F.get = Bt0._makeParamStoreGetter(this, I.config, B);
            return F
        }
    }
    rB1.default = DK1
});
var Dt0 = E((CN) => {
    var Vx9 = CN && CN.__createBinding || (Object.create ? function(A, B, Q, Z) {
            if (Z === void 0) Z = Q;
            var D = Object.getOwnPropertyDescriptor(B, Q);
            if (!D || ("get" in D ? !B.__esModule : D.writable || D.configurable)) D = {
                enumerable: !0,
                get: function() {
                    return B[Q]
                }
            };
            Object.defineProperty(A, Z, D)
        } : function(A, B, Q, Z) {
            if (Z === void 0) Z = Q;
            A[Z] = B[Q]
        }),
        Kx9 = CN && CN.__exportStar || function(A, B) {
            for (var Q in A)
                if (Q !== "default" && !Object.prototype.hasOwnProperty.call(B, Q)) Vx9(B, A, Q)
        };
    Object.defineProperty(CN, "__esModule", {
        value: !0
    });
    CN.StatsigClient = void 0;
    var Zt0 = Qt0();
    CN.StatsigClient = Zt0.default;
    Kx9(Jy(), CN);
    __STATSIG__ = Object.assign(Object.assign({}, __STATSIG__ !== null && __STATSIG__ !== void 0 ? __STATSIG__ : {}), {
        StatsigClient: Zt0.default
    });
    CN.default = __STATSIG__
});
var Zn1 = E((xo8, Ot0) => {
    var {
        defineProperty: IK1,
        getOwnPropertyDescriptor: yx9,
        getOwnPropertyNames: kx9
    } = Object, _x9 = Object.prototype.hasOwnProperty, YK1 = (A, B) => IK1(A, "name", {
        value: B,
        configurable: !0
    }), xx9 = (A, B) => {
        for (var Q in B) IK1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, vx9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of kx9(B))
                if (!_x9.call(A, D) && D !== Q) IK1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = yx9(B, D)) || Z.enumerable
                })
        }
        return A
    }, bx9 = (A) => vx9(IK1({}, "__esModule", {
        value: !0
    }), A), Ut0 = {};
    xx9(Ut0, {
        AlgorithmId: () => Nt0,
        EndpointURLScheme: () => qt0,
        FieldPosition: () => Lt0,
        HttpApiKeyAuthLocation: () => $t0,
        HttpAuthLocation: () => wt0,
        IniSectionType: () => Mt0,
        RequestHandlerProtocol: () => Rt0,
        SMITHY_CONTEXT_KEY: () => mx9,
        getDefaultClientConfiguration: () => gx9,
        resolveDefaultRuntimeConfig: () => ux9
    });
    Ot0.exports = bx9(Ut0);
    var wt0 = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(wt0 || {}),
        $t0 = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })($t0 || {}),
        qt0 = ((A) => {
            return A.HTTP = "http", A.HTTPS = "https", A
        })(qt0 || {}),
        Nt0 = ((A) => {
            return A.MD5 = "md5", A.CRC32 = "crc32", A.CRC32C = "crc32c", A.SHA1 = "sha1", A.SHA256 = "sha256", A
        })(Nt0 || {}),
        fx9 = YK1((A) => {
            let B = [];
            if (A.sha256 !== void 0) B.push({
                algorithmId: () => "sha256",
                checksumConstructor: () => A.sha256
            });
            if (A.md5 != null) B.push({
                algorithmId: () => "md5",
                checksumConstructor: () => A.md5
            });
            return {
                addChecksumAlgorithm(Q) {
                    B.push(Q)
                },
                checksumAlgorithms() {
                    return B
                }
            }
        }, "getChecksumConfiguration"),
        hx9 = YK1((A) => {
            let B = {};
            return A.checksumAlgorithms().forEach((Q) => {
                B[Q.algorithmId()] = Q.checksumConstructor()
            }), B
        }, "resolveChecksumRuntimeConfig"),
        gx9 = YK1((A) => {
            return fx9(A)
        }, "getDefaultClientConfiguration"),
        ux9 = YK1((A) => {
            return hx9(A)
        }, "resolveDefaultRuntimeConfig"),
        Lt0 = ((A) => {
            return A[A.HEADER = 0] = "HEADER", A[A.TRAILER = 1] = "TRAILER", A
        })(Lt0 || {}),
        mx9 = "__smithy_context",
        Mt0 = ((A) => {
            return A.PROFILE = "profile", A.SSO_SESSION = "sso-session", A.SERVICES = "services", A
        })(Mt0 || {}),
        Rt0 = ((A) => {
            return A.HTTP_0_9 = "http/0.9", A.HTTP_1_0 = "http/1.0", A.TDS_8_0 = "tds/8.0", A
        })(Rt0 || {})
});
var VV = E((vo8, yt0) => {
    var {
        defineProperty: WK1,
        getOwnPropertyDescriptor: dx9,
        getOwnPropertyNames: cx9
    } = Object, lx9 = Object.prototype.hasOwnProperty, Xy = (A, B) => WK1(A, "name", {
        value: B,
        configurable: !0
    }), px9 = (A, B) => {
        for (var Q in B) WK1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, ix9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of cx9(B))
                if (!lx9.call(A, D) && D !== Q) WK1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = dx9(B, D)) || Z.enumerable
                })
        }
        return A
    }, nx9 = (A) => ix9(WK1({}, "__esModule", {
        value: !0
    }), A), Tt0 = {};
    px9(Tt0, {
        Field: () => rx9,
        Fields: () => ox9,
        HttpRequest: () => tx9,
        HttpResponse: () => ex9,
        IHttpRequest: () => Pt0.HttpRequest,
        getHttpHandlerExtensionConfiguration: () => ax9,
        isValidHostname: () => jt0,
        resolveHttpHandlerRuntimeConfig: () => sx9
    });
    yt0.exports = nx9(Tt0);
    var ax9 = Xy((A) => {
            return {
                setHttpHandler(B) {
                    A.httpHandler = B
                },
                httpHandler() {
                    return A.httpHandler
                },
                updateHttpClientConfig(B, Q) {
                    A.httpHandler?.updateHttpClientConfig(B, Q)
                },
                httpHandlerConfigs() {
                    return A.httpHandler.httpHandlerConfigs()
                }
            }
        }, "getHttpHandlerExtensionConfiguration"),
        sx9 = Xy((A) => {
            return {
                httpHandler: A.httpHandler()
            }
        }, "resolveHttpHandlerRuntimeConfig"),
        Pt0 = Zn1(),
        rx9 = class {
            static {
                Xy(this, "Field")
            }
            constructor({
                name: A,
                kind: B = Pt0.FieldPosition.HEADER,
                values: Q = []
            }) {
                this.name = A, this.kind = B, this.values = Q
            }
            add(A) {
                this.values.push(A)
            }
            set(A) {
                this.values = A
            }
            remove(A) {
                this.values = this.values.filter((B) => B !== A)
            }
            toString() {
                return this.values.map((A) => A.includes(",") || A.includes(" ") ? `"${A}"` : A).join(", ")
            }
            get() {
                return this.values
            }
        },
        ox9 = class {
            constructor({
                fields: A = [],
                encoding: B = "utf-8"
            }) {
                this.entries = {}, A.forEach(this.setField.bind(this)), this.encoding = B
            }
            static {
                Xy(this, "Fields")
            }
            setField(A) {
                this.entries[A.name.toLowerCase()] = A
            }
            getField(A) {
                return this.entries[A.toLowerCase()]
            }
            removeField(A) {
                delete this.entries[A.toLowerCase()]
            }
            getByType(A) {
                return Object.values(this.entries).filter((B) => B.kind === A)
            }
        },
        tx9 = class A {
            static {
                Xy(this, "HttpRequest")
            }
            constructor(B) {
                this.method = B.method || "GET", this.hostname = B.hostname || "localhost", this.port = B.port, this.query = B.query || {}, this.headers = B.headers || {}, this.body = B.body, this.protocol = B.protocol ? B.protocol.slice(-1) !== ":" ? `${B.protocol}:` : B.protocol : "https:", this.path = B.path ? B.path.charAt(0) !== "/" ? `/${B.path}` : B.path : "/", this.username = B.username, this.password = B.password, this.fragment = B.fragment
            }
            static clone(B) {
                let Q = new A({
                    ...B,
                    headers: {
                        ...B.headers
                    }
                });
                if (Q.query) Q.query = St0(Q.query);
                return Q
            }
            static isInstance(B) {
                if (!B) return !1;
                let Q = B;
                return "method" in Q && "protocol" in Q && "hostname" in Q && "path" in Q && typeof Q.query === "object" && typeof Q.headers === "object"
            }
            clone() {
                return A.clone(this)
            }
        };

    function St0(A) {
        return Object.keys(A).reduce((B, Q) => {
            let Z = A[Q];
            return {
                ...B,
                [Q]: Array.isArray(Z) ? [...Z] : Z
            }
        }, {})
    }
    Xy(St0, "cloneQuery");
    var ex9 = class {
        static {
            Xy(this, "HttpResponse")
        }
        constructor(A) {
            this.statusCode = A.statusCode, this.reason = A.reason, this.headers = A.headers || {}, this.body = A.body
        }
        static isInstance(A) {
            if (!A) return !1;
            let B = A;
            return typeof B.statusCode === "number" && typeof B.headers === "object"
        }
    };

    function jt0(A) {
        return /^[a-z0-9][a-z0-9\.\-]*[a-z0-9]$/.test(A)
    }
    Xy(jt0, "isValidHostname")
});
var A91 = E((go8, bt0) => {
    var {
        defineProperty: XK1,
        getOwnPropertyDescriptor: Av9,
        getOwnPropertyNames: Bv9
    } = Object, Qv9 = Object.prototype.hasOwnProperty, JK1 = (A, B) => XK1(A, "name", {
        value: B,
        configurable: !0
    }), Zv9 = (A, B) => {
        for (var Q in B) XK1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Dv9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Bv9(B))
                if (!Qv9.call(A, D) && D !== Q) XK1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Av9(B, D)) || Z.enumerable
                })
        }
        return A
    }, Gv9 = (A) => Dv9(XK1({}, "__esModule", {
        value: !0
    }), A), kt0 = {};
    Zv9(kt0, {
        getHostHeaderPlugin: () => Iv9,
        hostHeaderMiddleware: () => xt0,
        hostHeaderMiddlewareOptions: () => vt0,
        resolveHostHeaderConfig: () => _t0
    });
    bt0.exports = Gv9(kt0);
    var Fv9 = VV();

    function _t0(A) {
        return A
    }
    JK1(_t0, "resolveHostHeaderConfig");
    var xt0 = JK1((A) => (B) => async (Q) => {
            if (!Fv9.HttpRequest.isInstance(Q.request)) return B(Q);
            let {
                request: Z
            } = Q, {
                handlerProtocol: D = ""
            } = A.requestHandler.metadata || {};
            if (D.indexOf("h2") >= 0 && !Z.headers[":authority"]) delete Z.headers.host, Z.headers[":authority"] = Z.hostname + (Z.port ? ":" + Z.port : "");
            else if (!Z.headers.host) {
                let G = Z.hostname;
                if (Z.port != null) G += `:${Z.port}`;
                Z.headers.host = G
            }
            return B(Q)
        }, "hostHeaderMiddleware"),
        vt0 = {
            name: "hostHeaderMiddleware",
            step: "build",
            priority: "low",
            tags: ["HOST"],
            override: !0
        },
        Iv9 = JK1((A) => ({
            applyToStack: JK1((B) => {
                B.add(xt0(A), vt0)
            }, "applyToStack")
        }), "getHostHeaderPlugin")
});
var B91 = E((uo8, ut0) => {
    var {
        defineProperty: VK1,
        getOwnPropertyDescriptor: Yv9,
        getOwnPropertyNames: Wv9
    } = Object, Jv9 = Object.prototype.hasOwnProperty, Dn1 = (A, B) => VK1(A, "name", {
        value: B,
        configurable: !0
    }), Xv9 = (A, B) => {
        for (var Q in B) VK1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Vv9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Wv9(B))
                if (!Jv9.call(A, D) && D !== Q) VK1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Yv9(B, D)) || Z.enumerable
                })
        }
        return A
    }, Kv9 = (A) => Vv9(VK1({}, "__esModule", {
        value: !0
    }), A), ft0 = {};
    Xv9(ft0, {
        getLoggerPlugin: () => Cv9,
        loggerMiddleware: () => ht0,
        loggerMiddlewareOptions: () => gt0
    });
    ut0.exports = Kv9(ft0);
    var ht0 = Dn1(() => (A, B) => async (Q) => {
            try {
                let Z = await A(Q),
                    {
                        clientName: D,
                        commandName: G,
                        logger: F,
                        dynamoDbDocumentClientOptions: I = {}
                    } = B,
                    {
                        overrideInputFilterSensitiveLog: Y,
                        overrideOutputFilterSensitiveLog: W
                    } = I,
                    J = Y ?? B.inputFilterSensitiveLog,
                    X = W ?? B.outputFilterSensitiveLog,
                    {
                        $metadata: V,
                        ...K
                    } = Z.output;
                return F?.info?.({
                    clientName: D,
                    commandName: G,
                    input: J(Q.input),
                    output: X(K),
                    metadata: V
                }), Z
            } catch (Z) {
                let {
                    clientName: D,
                    commandName: G,
                    logger: F,
                    dynamoDbDocumentClientOptions: I = {}
                } = B, {
                    overrideInputFilterSensitiveLog: Y
                } = I, W = Y ?? B.inputFilterSensitiveLog;
                throw F?.error?.({
                    clientName: D,
                    commandName: G,
                    input: W(Q.input),
                    error: Z,
                    metadata: Z.$metadata
                }), Z
            }
        }, "loggerMiddleware"),
        gt0 = {
            name: "loggerMiddleware",
            tags: ["LOGGER"],
            step: "initialize",
            override: !0
        },
        Cv9 = Dn1((A) => ({
            applyToStack: Dn1((B) => {
                B.add(ht0(), gt0)
            }, "applyToStack")
        }), "getLoggerPlugin")
});
var Q91 = E((mo8, lt0) => {
    var {
        defineProperty: CK1,
        getOwnPropertyDescriptor: Hv9,
        getOwnPropertyNames: zv9
    } = Object, Ev9 = Object.prototype.hasOwnProperty, KK1 = (A, B) => CK1(A, "name", {
        value: B,
        configurable: !0
    }), Uv9 = (A, B) => {
        for (var Q in B) CK1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, wv9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of zv9(B))
                if (!Ev9.call(A, D) && D !== Q) CK1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Hv9(B, D)) || Z.enumerable
                })
        }
        return A
    }, $v9 = (A) => wv9(CK1({}, "__esModule", {
        value: !0
    }), A), mt0 = {};
    Uv9(mt0, {
        addRecursionDetectionMiddlewareOptions: () => ct0,
        getRecursionDetectionPlugin: () => Mv9,
        recursionDetectionMiddleware: () => dt0
    });
    lt0.exports = $v9(mt0);
    var qv9 = VV(),
        Gn1 = "X-Amzn-Trace-Id",
        Nv9 = "AWS_LAMBDA_FUNCTION_NAME",
        Lv9 = "_X_AMZN_TRACE_ID",
        dt0 = KK1((A) => (B) => async (Q) => {
            let {
                request: Z
            } = Q;
            if (!qv9.HttpRequest.isInstance(Z) || A.runtime !== "node") return B(Q);
            let D = Object.keys(Z.headers ?? {}).find((Y) => Y.toLowerCase() === Gn1.toLowerCase()) ?? Gn1;
            if (Z.headers.hasOwnProperty(D)) return B(Q);
            let G = process.env[Nv9],
                F = process.env[Lv9],
                I = KK1((Y) => typeof Y === "string" && Y.length > 0, "nonEmptyString");
            if (I(G) && I(F)) Z.headers[Gn1] = F;
            return B({
                ...Q,
                request: Z
            })
        }, "recursionDetectionMiddleware"),
        ct0 = {
            step: "build",
            tags: ["RECURSION_DETECTION"],
            name: "recursionDetectionMiddleware",
            override: !0,
            priority: "low"
        },
        Mv9 = KK1((A) => ({
            applyToStack: KK1((B) => {
                B.add(dt0(A), ct0)
            }, "applyToStack")
        }), "getRecursionDetectionPlugin")
});
var Fn1 = E((do8, et0) => {
    var {
        defineProperty: HK1,
        getOwnPropertyDescriptor: Rv9,
        getOwnPropertyNames: Ov9
    } = Object, Tv9 = Object.prototype.hasOwnProperty, zK1 = (A, B) => HK1(A, "name", {
        value: B,
        configurable: !0
    }), Pv9 = (A, B) => {
        for (var Q in B) HK1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Sv9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Ov9(B))
                if (!Tv9.call(A, D) && D !== Q) HK1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Rv9(B, D)) || Z.enumerable
                })
        }
        return A
    }, jv9 = (A) => Sv9(HK1({}, "__esModule", {
        value: !0
    }), A), pt0 = {};
    Pv9(pt0, {
        AlgorithmId: () => st0,
        EndpointURLScheme: () => at0,
        FieldPosition: () => rt0,
        HttpApiKeyAuthLocation: () => nt0,
        HttpAuthLocation: () => it0,
        IniSectionType: () => ot0,
        RequestHandlerProtocol: () => tt0,
        SMITHY_CONTEXT_KEY: () => vv9,
        getDefaultClientConfiguration: () => _v9,
        resolveDefaultRuntimeConfig: () => xv9
    });
    et0.exports = jv9(pt0);
    var it0 = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(it0 || {}),
        nt0 = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(nt0 || {}),
        at0 = ((A) => {
            return A.HTTP = "http", A.HTTPS = "https", A
        })(at0 || {}),
        st0 = ((A) => {
            return A.MD5 = "md5", A.CRC32 = "crc32", A.CRC32C = "crc32c", A.SHA1 = "sha1", A.SHA256 = "sha256", A
        })(st0 || {}),
        yv9 = zK1((A) => {
            let B = [];
            if (A.sha256 !== void 0) B.push({
                algorithmId: () => "sha256",
                checksumConstructor: () => A.sha256
            });
            if (A.md5 != null) B.push({
                algorithmId: () => "md5",
                checksumConstructor: () => A.md5
            });
            return {
                addChecksumAlgorithm(Q) {
                    B.push(Q)
                },
                checksumAlgorithms() {
                    return B
                }
            }
        }, "getChecksumConfiguration"),
        kv9 = zK1((A) => {
            let B = {};
            return A.checksumAlgorithms().forEach((Q) => {
                B[Q.algorithmId()] = Q.checksumConstructor()
            }), B
        }, "resolveChecksumRuntimeConfig"),
        _v9 = zK1((A) => {
            return yv9(A)
        }, "getDefaultClientConfiguration"),
        xv9 = zK1((A) => {
            return kv9(A)
        }, "resolveDefaultRuntimeConfig"),
        rt0 = ((A) => {
            return A[A.HEADER = 0] = "HEADER", A[A.TRAILER = 1] = "TRAILER", A
        })(rt0 || {}),
        vv9 = "__smithy_context",
        ot0 = ((A) => {
            return A.PROFILE = "profile", A.SSO_SESSION = "sso-session", A.SERVICES = "services", A
        })(ot0 || {}),
        tt0 = ((A) => {
            return A.HTTP_0_9 = "http/0.9", A.HTTP_1_0 = "http/1.0", A.TDS_8_0 = "tds/8.0", A
        })(tt0 || {})
});
var We0 = E((co8, Ye0) => {
    var {
        defineProperty: EK1,
        getOwnPropertyDescriptor: bv9,
        getOwnPropertyNames: fv9
    } = Object, hv9 = Object.prototype.hasOwnProperty, UK1 = (A, B) => EK1(A, "name", {
        value: B,
        configurable: !0
    }), gv9 = (A, B) => {
        for (var Q in B) EK1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, uv9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of fv9(B))
                if (!hv9.call(A, D) && D !== Q) EK1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = bv9(B, D)) || Z.enumerable
                })
        }
        return A
    }, mv9 = (A) => uv9(EK1({}, "__esModule", {
        value: !0
    }), A), Ae0 = {};
    gv9(Ae0, {
        AlgorithmId: () => De0,
        EndpointURLScheme: () => Ze0,
        FieldPosition: () => Ge0,
        HttpApiKeyAuthLocation: () => Qe0,
        HttpAuthLocation: () => Be0,
        IniSectionType: () => Fe0,
        RequestHandlerProtocol: () => Ie0,
        SMITHY_CONTEXT_KEY: () => iv9,
        getDefaultClientConfiguration: () => lv9,
        resolveDefaultRuntimeConfig: () => pv9
    });
    Ye0.exports = mv9(Ae0);
    var Be0 = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(Be0 || {}),
        Qe0 = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(Qe0 || {}),
        Ze0 = ((A) => {
            return A.HTTP = "http", A.HTTPS = "https", A
        })(Ze0 || {}),
        De0 = ((A) => {
            return A.MD5 = "md5", A.CRC32 = "crc32", A.CRC32C = "crc32c", A.SHA1 = "sha1", A.SHA256 = "sha256", A
        })(De0 || {}),
        dv9 = UK1((A) => {
            let B = [];
            if (A.sha256 !== void 0) B.push({
                algorithmId: () => "sha256",
                checksumConstructor: () => A.sha256
            });
            if (A.md5 != null) B.push({
                algorithmId: () => "md5",
                checksumConstructor: () => A.md5
            });
            return {
                addChecksumAlgorithm(Q) {
                    B.push(Q)
                },
                checksumAlgorithms() {
                    return B
                }
            }
        }, "getChecksumConfiguration"),
        cv9 = UK1((A) => {
            let B = {};
            return A.checksumAlgorithms().forEach((Q) => {
                B[Q.algorithmId()] = Q.checksumConstructor()
            }), B
        }, "resolveChecksumRuntimeConfig"),
        lv9 = UK1((A) => {
            return dv9(A)
        }, "getDefaultClientConfiguration"),
        pv9 = UK1((A) => {
            return cv9(A)
        }, "resolveDefaultRuntimeConfig"),
        Ge0 = ((A) => {
            return A[A.HEADER = 0] = "HEADER", A[A.TRAILER = 1] = "TRAILER", A
        })(Ge0 || {}),
        iv9 = "__smithy_context",
        Fe0 = ((A) => {
            return A.PROFILE = "profile", A.SSO_SESSION = "sso-session", A.SERVICES = "services", A
        })(Fe0 || {}),
        Ie0 = ((A) => {
            return A.HTTP_0_9 = "http/0.9", A.HTTP_1_0 = "http/1.0", A.TDS_8_0 = "tds/8.0", A
        })(Ie0 || {})
});
var C5 = E((lo8, Ke0) => {
    var {
        defineProperty: wK1,
        getOwnPropertyDescriptor: nv9,
        getOwnPropertyNames: av9
    } = Object, sv9 = Object.prototype.hasOwnProperty, Xe0 = (A, B) => wK1(A, "name", {
        value: B,
        configurable: !0
    }), rv9 = (A, B) => {
        for (var Q in B) wK1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, ov9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of av9(B))
                if (!sv9.call(A, D) && D !== Q) wK1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = nv9(B, D)) || Z.enumerable
                })
        }
        return A
    }, tv9 = (A) => ov9(wK1({}, "__esModule", {
        value: !0
    }), A), Ve0 = {};
    rv9(Ve0, {
        getSmithyContext: () => ev9,
        normalizeProvider: () => Ab9
    });
    Ke0.exports = tv9(Ve0);
    var Je0 = We0(),
        ev9 = Xe0((A) => A[Je0.SMITHY_CONTEXT_KEY] || (A[Je0.SMITHY_CONTEXT_KEY] = {}), "getSmithyContext"),
        Ab9 = Xe0((A) => {
            if (typeof A === "function") return A;
            let B = Promise.resolve(A);
            return () => B
        }, "normalizeProvider")
});
var Le0 = E((po8, Ne0) => {
    var {
        defineProperty: $K1,
        getOwnPropertyDescriptor: Bb9,
        getOwnPropertyNames: Qb9
    } = Object, Zb9 = Object.prototype.hasOwnProperty, qK1 = (A, B) => $K1(A, "name", {
        value: B,
        configurable: !0
    }), Db9 = (A, B) => {
        for (var Q in B) $K1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Gb9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Qb9(B))
                if (!Zb9.call(A, D) && D !== Q) $K1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Bb9(B, D)) || Z.enumerable
                })
        }
        return A
    }, Fb9 = (A) => Gb9($K1({}, "__esModule", {
        value: !0
    }), A), Ce0 = {};
    Db9(Ce0, {
        AlgorithmId: () => Ue0,
        EndpointURLScheme: () => Ee0,
        FieldPosition: () => we0,
        HttpApiKeyAuthLocation: () => ze0,
        HttpAuthLocation: () => He0,
        IniSectionType: () => $e0,
        RequestHandlerProtocol: () => qe0,
        SMITHY_CONTEXT_KEY: () => Xb9,
        getDefaultClientConfiguration: () => Wb9,
        resolveDefaultRuntimeConfig: () => Jb9
    });
    Ne0.exports = Fb9(Ce0);
    var He0 = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(He0 || {}),
        ze0 = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(ze0 || {}),
        Ee0 = ((A) => {
            return A.HTTP = "http", A.HTTPS = "https", A
        })(Ee0 || {}),
        Ue0 = ((A) => {
            return A.MD5 = "md5", A.CRC32 = "crc32", A.CRC32C = "crc32c", A.SHA1 = "sha1", A.SHA256 = "sha256", A
        })(Ue0 || {}),
        Ib9 = qK1((A) => {
            let B = [];
            if (A.sha256 !== void 0) B.push({
                algorithmId: () => "sha256",
                checksumConstructor: () => A.sha256
            });
            if (A.md5 != null) B.push({
                algorithmId: () => "md5",
                checksumConstructor: () => A.md5
            });
            return {
                addChecksumAlgorithm(Q) {
                    B.push(Q)
                },
                checksumAlgorithms() {
                    return B
                }
            }
        }, "getChecksumConfiguration"),
        Yb9 = qK1((A) => {
            let B = {};
            return A.checksumAlgorithms().forEach((Q) => {
                B[Q.algorithmId()] = Q.checksumConstructor()
            }), B
        }, "resolveChecksumRuntimeConfig"),
        Wb9 = qK1((A) => {
            return Ib9(A)
        }, "getDefaultClientConfiguration"),
        Jb9 = qK1((A) => {
            return Yb9(A)
        }, "resolveDefaultRuntimeConfig"),
        we0 = ((A) => {
            return A[A.HEADER = 0] = "HEADER", A[A.TRAILER = 1] = "TRAILER", A
        })(we0 || {}),
        Xb9 = "__smithy_context",
        $e0 = ((A) => {
            return A.PROFILE = "profile", A.SSO_SESSION = "sso-session", A.SERVICES = "services", A
        })($e0 || {}),
        qe0 = ((A) => {
            return A.HTTP_0_9 = "http/0.9", A.HTTP_1_0 = "http/1.0", A.TDS_8_0 = "tds/8.0", A
        })(qe0 || {})
});
var Se0 = E((io8, Pe0) => {
    var {
        defineProperty: NK1,
        getOwnPropertyDescriptor: Vb9,
        getOwnPropertyNames: Kb9
    } = Object, Cb9 = Object.prototype.hasOwnProperty, Vy = (A, B) => NK1(A, "name", {
        value: B,
        configurable: !0
    }), Hb9 = (A, B) => {
        for (var Q in B) NK1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, zb9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Kb9(B))
                if (!Cb9.call(A, D) && D !== Q) NK1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Vb9(B, D)) || Z.enumerable
                })
        }
        return A
    }, Eb9 = (A) => zb9(NK1({}, "__esModule", {
        value: !0
    }), A), Me0 = {};
    Hb9(Me0, {
        Field: () => $b9,
        Fields: () => qb9,
        HttpRequest: () => Nb9,
        HttpResponse: () => Lb9,
        IHttpRequest: () => Re0.HttpRequest,
        getHttpHandlerExtensionConfiguration: () => Ub9,
        isValidHostname: () => Te0,
        resolveHttpHandlerRuntimeConfig: () => wb9
    });
    Pe0.exports = Eb9(Me0);
    var Ub9 = Vy((A) => {
            return {
                setHttpHandler(B) {
                    A.httpHandler = B
                },
                httpHandler() {
                    return A.httpHandler
                },
                updateHttpClientConfig(B, Q) {
                    A.httpHandler?.updateHttpClientConfig(B, Q)
                },
                httpHandlerConfigs() {
                    return A.httpHandler.httpHandlerConfigs()
                }
            }
        }, "getHttpHandlerExtensionConfiguration"),
        wb9 = Vy((A) => {
            return {
                httpHandler: A.httpHandler()
            }
        }, "resolveHttpHandlerRuntimeConfig"),
        Re0 = Le0(),
        $b9 = class {
            static {
                Vy(this, "Field")
            }
            constructor({
                name: A,
                kind: B = Re0.FieldPosition.HEADER,
                values: Q = []
            }) {
                this.name = A, this.kind = B, this.values = Q
            }
            add(A) {
                this.values.push(A)
            }
            set(A) {
                this.values = A
            }
            remove(A) {
                this.values = this.values.filter((B) => B !== A)
            }
            toString() {
                return this.values.map((A) => A.includes(",") || A.includes(" ") ? `"${A}"` : A).join(", ")
            }
            get() {
                return this.values
            }
        },
        qb9 = class {
            constructor({
                fields: A = [],
                encoding: B = "utf-8"
            }) {
                this.entries = {}, A.forEach(this.setField.bind(this)), this.encoding = B
            }
            static {
                Vy(this, "Fields")
            }
            setField(A) {
                this.entries[A.name.toLowerCase()] = A
            }
            getField(A) {
                return this.entries[A.toLowerCase()]
            }
            removeField(A) {
                delete this.entries[A.toLowerCase()]
            }
            getByType(A) {
                return Object.values(this.entries).filter((B) => B.kind === A)
            }
        },
        Nb9 = class A {
            static {
                Vy(this, "HttpRequest")
            }
            constructor(B) {
                this.method = B.method || "GET", this.hostname = B.hostname || "localhost", this.port = B.port, this.query = B.query || {}, this.headers = B.headers || {}, this.body = B.body, this.protocol = B.protocol ? B.protocol.slice(-1) !== ":" ? `${B.protocol}:` : B.protocol : "https:", this.path = B.path ? B.path.charAt(0) !== "/" ? `/${B.path}` : B.path : "/", this.username = B.username, this.password = B.password, this.fragment = B.fragment
            }
            static clone(B) {
                let Q = new A({
                    ...B,
                    headers: {
                        ...B.headers
                    }
                });
                if (Q.query) Q.query = Oe0(Q.query);
                return Q
            }
            static isInstance(B) {
                if (!B) return !1;
                let Q = B;
                return "method" in Q && "protocol" in Q && "hostname" in Q && "path" in Q && typeof Q.query === "object" && typeof Q.headers === "object"
            }
            clone() {
                return A.clone(this)
            }
        };

    function Oe0(A) {
        return Object.keys(A).reduce((B, Q) => {
            let Z = A[Q];
            return {
                ...B,
                [Q]: Array.isArray(Z) ? [...Z] : Z
            }
        }, {})
    }
    Vy(Oe0, "cloneQuery");
    var Lb9 = class {
        static {
            Vy(this, "HttpResponse")
        }
        constructor(A) {
            this.statusCode = A.statusCode, this.reason = A.reason, this.headers = A.headers || {}, this.body = A.body
        }
        static isInstance(A) {
            if (!A) return !1;
            let B = A;
            return typeof B.statusCode === "number" && typeof B.headers === "object"
        }
    };

    function Te0(A) {
        return /^[a-z0-9][a-z0-9\.\-]*[a-z0-9]$/.test(A)
    }
    Vy(Te0, "isValidHostname")
});
var y3 = E((ro8, be0) => {
    var {
        defineProperty: LK1,
        getOwnPropertyDescriptor: Mb9,
        getOwnPropertyNames: Rb9
    } = Object, Ob9 = Object.prototype.hasOwnProperty, MK1 = (A, B) => LK1(A, "name", {
        value: B,
        configurable: !0
    }), Tb9 = (A, B) => {
        for (var Q in B) LK1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Pb9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Rb9(B))
                if (!Ob9.call(A, D) && D !== Q) LK1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Mb9(B, D)) || Z.enumerable
                })
        }
        return A
    }, Sb9 = (A) => Pb9(LK1({}, "__esModule", {
        value: !0
    }), A), je0 = {};
    Tb9(je0, {
        deserializerMiddleware: () => ye0,
        deserializerMiddlewareOption: () => _e0,
        getSerdePlugin: () => ve0,
        serializerMiddleware: () => ke0,
        serializerMiddlewareOption: () => xe0
    });
    be0.exports = Sb9(je0);
    var jb9 = Se0(),
        ye0 = MK1((A, B) => (Q, Z) => async (D) => {
            let {
                response: G
            } = await Q(D);
            try {
                let F = await B(G, A);
                return {
                    response: G,
                    output: F
                }
            } catch (F) {
                if (Object.defineProperty(F, "$response", {
                        value: G
                    }), !("$metadata" in F)) {
                    try {
                        F.message += `
  Deserialization error: to see the raw response, inspect the hidden field {error}.$response on this object.`
                    } catch (Y) {
                        if (!Z.logger || Z.logger?.constructor?.name === "NoOpLogger") console.warn("Deserialization error: to see the raw response, inspect the hidden field {error}.$response on this object.");
                        else Z.logger?.warn?.("Deserialization error: to see the raw response, inspect the hidden field {error}.$response on this object.")
                    }
                    if (typeof F.$responseBodyText !== "undefined") {
                        if (F.$response) F.$response.body = F.$responseBodyText
                    }
                    try {
                        if (jb9.HttpResponse.isInstance(G)) {
                            let {
                                headers: Y = {}
                            } = G, W = Object.entries(Y);
                            F.$metadata = {
                                httpStatusCode: G.statusCode,
                                requestId: In1(/^x-[\w-]+-request-?id$/, W),
                                extendedRequestId: In1(/^x-[\w-]+-id-2$/, W),
                                cfId: In1(/^x-[\w-]+-cf-id$/, W)
                            }
                        }
                    } catch (Y) {}
                }
                throw F
            }
        }, "deserializerMiddleware"),
        In1 = MK1((A, B) => {
            return (B.find(([Q]) => {
                return Q.match(A)
            }) || [void 0, void 0])[1]
        }, "findHeader"),
        ke0 = MK1((A, B) => (Q, Z) => async (D) => {
            let G = A,
                F = Z.endpointV2?.url && G.urlParser ? async () => G.urlParser(Z.endpointV2.url): G.endpoint;
            if (!F) throw new Error("No valid endpoint provider available.");
            let I = await B(D.input, {
                ...A,
                endpoint: F
            });
            return Q({
                ...D,
                request: I
            })
        }, "serializerMiddleware"),
        _e0 = {
            name: "deserializerMiddleware",
            step: "deserialize",
            tags: ["DESERIALIZER"],
            override: !0
        },
        xe0 = {
            name: "serializerMiddleware",
            step: "serialize",
            tags: ["SERIALIZER"],
            override: !0
        };

    function ve0(A, B, Q) {
        return {
            applyToStack: (Z) => {
                Z.add(ye0(A, Q), _e0), Z.add(ke0(A, B), xe0)
            }
        }
    }
    MK1(ve0, "getSerdePlugin")
});
var Ch = E((oo8, me0) => {
    var {
        defineProperty: RK1,
        getOwnPropertyDescriptor: yb9,
        getOwnPropertyNames: kb9
    } = Object, _b9 = Object.prototype.hasOwnProperty, Ky = (A, B) => RK1(A, "name", {
        value: B,
        configurable: !0
    }), xb9 = (A, B) => {
        for (var Q in B) RK1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, vb9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of kb9(B))
                if (!_b9.call(A, D) && D !== Q) RK1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = yb9(B, D)) || Z.enumerable
                })
        }
        return A
    }, bb9 = (A) => vb9(RK1({}, "__esModule", {
        value: !0
    }), A), fe0 = {};
    xb9(fe0, {
        Field: () => gb9,
        Fields: () => ub9,
        HttpRequest: () => mb9,
        HttpResponse: () => db9,
        IHttpRequest: () => he0.HttpRequest,
        getHttpHandlerExtensionConfiguration: () => fb9,
        isValidHostname: () => ue0,
        resolveHttpHandlerRuntimeConfig: () => hb9
    });
    me0.exports = bb9(fe0);
    var fb9 = Ky((A) => {
            return {
                setHttpHandler(B) {
                    A.httpHandler = B
                },
                httpHandler() {
                    return A.httpHandler
                },
                updateHttpClientConfig(B, Q) {
                    A.httpHandler?.updateHttpClientConfig(B, Q)
                },
                httpHandlerConfigs() {
                    return A.httpHandler.httpHandlerConfigs()
                }
            }
        }, "getHttpHandlerExtensionConfiguration"),
        hb9 = Ky((A) => {
            return {
                httpHandler: A.httpHandler()
            }
        }, "resolveHttpHandlerRuntimeConfig"),
        he0 = Fn1(),
        gb9 = class {
            static {
                Ky(this, "Field")
            }
            constructor({
                name: A,
                kind: B = he0.FieldPosition.HEADER,
                values: Q = []
            }) {
                this.name = A, this.kind = B, this.values = Q
            }
            add(A) {
                this.values.push(A)
            }
            set(A) {
                this.values = A
            }
            remove(A) {
                this.values = this.values.filter((B) => B !== A)
            }
            toString() {
                return this.values.map((A) => A.includes(",") || A.includes(" ") ? `"${A}"` : A).join(", ")
            }
            get() {
                return this.values
            }
        },
        ub9 = class {
            constructor({
                fields: A = [],
                encoding: B = "utf-8"
            }) {
                this.entries = {}, A.forEach(this.setField.bind(this)), this.encoding = B
            }
            static {
                Ky(this, "Fields")
            }
            setField(A) {
                this.entries[A.name.toLowerCase()] = A
            }
            getField(A) {
                return this.entries[A.toLowerCase()]
            }
            removeField(A) {
                delete this.entries[A.toLowerCase()]
            }
            getByType(A) {
                return Object.values(this.entries).filter((B) => B.kind === A)
            }
        },
        mb9 = class A {
            static {
                Ky(this, "HttpRequest")
            }
            constructor(B) {
                this.method = B.method || "GET", this.hostname = B.hostname || "localhost", this.port = B.port, this.query = B.query || {}, this.headers = B.headers || {}, this.body = B.body, this.protocol = B.protocol ? B.protocol.slice(-1) !== ":" ? `${B.protocol}:` : B.protocol : "https:", this.path = B.path ? B.path.charAt(0) !== "/" ? `/${B.path}` : B.path : "/", this.username = B.username, this.password = B.password, this.fragment = B.fragment
            }
            static clone(B) {
                let Q = new A({
                    ...B,
                    headers: {
                        ...B.headers
                    }
                });
                if (Q.query) Q.query = ge0(Q.query);
                return Q
            }
            static isInstance(B) {
                if (!B) return !1;
                let Q = B;
                return "method" in Q && "protocol" in Q && "hostname" in Q && "path" in Q && typeof Q.query === "object" && typeof Q.headers === "object"
            }
            clone() {
                return A.clone(this)
            }
        };

    function ge0(A) {
        return Object.keys(A).reduce((B, Q) => {
            let Z = A[Q];
            return {
                ...B,
                [Q]: Array.isArray(Z) ? [...Z] : Z
            }
        }, {})
    }
    Ky(ge0, "cloneQuery");
    var db9 = class {
        static {
            Ky(this, "HttpResponse")
        }
        constructor(A) {
            this.statusCode = A.statusCode, this.reason = A.reason, this.headers = A.headers || {}, this.body = A.body
        }
        static isInstance(A) {
            if (!A) return !1;
            let B = A;
            return typeof B.statusCode === "number" && typeof B.headers === "object"
        }
    };

    function ue0(A) {
        return /^[a-z0-9][a-z0-9\.\-]*[a-z0-9]$/.test(A)
    }
    Ky(ue0, "isValidHostname")
});
var le0 = E((Bt8, ce0) => {
    var {
        defineProperty: OK1,
        getOwnPropertyDescriptor: cb9,
        getOwnPropertyNames: lb9
    } = Object, pb9 = Object.prototype.hasOwnProperty, ib9 = (A, B) => OK1(A, "name", {
        value: B,
        configurable: !0
    }), nb9 = (A, B) => {
        for (var Q in B) OK1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, ab9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of lb9(B))
                if (!pb9.call(A, D) && D !== Q) OK1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = cb9(B, D)) || Z.enumerable
                })
        }
        return A
    }, sb9 = (A) => ab9(OK1({}, "__esModule", {
        value: !0
    }), A), de0 = {};
    nb9(de0, {
        isArrayBuffer: () => rb9
    });
    ce0.exports = sb9(de0);
    var rb9 = ib9((A) => typeof ArrayBuffer === "function" && A instanceof ArrayBuffer || Object.prototype.toString.call(A) === "[object ArrayBuffer]", "isArrayBuffer")
});
var DZ = E((Qt8, ne0) => {
    var {
        defineProperty: TK1,
        getOwnPropertyDescriptor: ob9,
        getOwnPropertyNames: tb9
    } = Object, eb9 = Object.prototype.hasOwnProperty, pe0 = (A, B) => TK1(A, "name", {
        value: B,
        configurable: !0
    }), Af9 = (A, B) => {
        for (var Q in B) TK1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Bf9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of tb9(B))
                if (!eb9.call(A, D) && D !== Q) TK1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = ob9(B, D)) || Z.enumerable
                })
        }
        return A
    }, Qf9 = (A) => Bf9(TK1({}, "__esModule", {
        value: !0
    }), A), ie0 = {};
    Af9(ie0, {
        fromArrayBuffer: () => Df9,
        fromString: () => Gf9
    });
    ne0.exports = Qf9(ie0);
    var Zf9 = le0(),
        Yn1 = W1("buffer"),
        Df9 = pe0((A, B = 0, Q = A.byteLength - B) => {
            if (!Zf9.isArrayBuffer(A)) throw new TypeError(`The "input" argument must be ArrayBuffer. Received type ${typeof A} (${A})`);
            return Yn1.Buffer.from(A, B, Q)
        }, "fromArrayBuffer"),
        Gf9 = pe0((A, B) => {
            if (typeof A !== "string") throw new TypeError(`The "input" argument must be of type string. Received type ${typeof A} (${A})`);
            return B ? Yn1.Buffer.from(A, B) : Yn1.Buffer.from(A)
        }, "fromString")
});
var re0 = E((ae0) => {
    Object.defineProperty(ae0, "__esModule", {
        value: !0
    });
    ae0.fromBase64 = void 0;
    var Ff9 = DZ(),
        If9 = /^[A-Za-z0-9+/]*={0,2}$/,
        Yf9 = (A) => {
            if (A.length * 3 % 4 !== 0) throw new TypeError("Incorrect padding on base64 string.");
            if (!If9.exec(A)) throw new TypeError("Invalid base64 string.");
            let B = Ff9.fromString(A, "base64");
            return new Uint8Array(B.buffer, B.byteOffset, B.byteLength)
        };
    ae0.fromBase64 = Yf9
});
var nB = E((Dt8, A1A) => {
    var {
        defineProperty: PK1,
        getOwnPropertyDescriptor: Wf9,
        getOwnPropertyNames: Jf9
    } = Object, Xf9 = Object.prototype.hasOwnProperty, Wn1 = (A, B) => PK1(A, "name", {
        value: B,
        configurable: !0
    }), Vf9 = (A, B) => {
        for (var Q in B) PK1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Kf9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Jf9(B))
                if (!Xf9.call(A, D) && D !== Q) PK1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Wf9(B, D)) || Z.enumerable
                })
        }
        return A
    }, Cf9 = (A) => Kf9(PK1({}, "__esModule", {
        value: !0
    }), A), oe0 = {};
    Vf9(oe0, {
        fromUtf8: () => ee0,
        toUint8Array: () => Hf9,
        toUtf8: () => zf9
    });
    A1A.exports = Cf9(oe0);
    var te0 = DZ(),
        ee0 = Wn1((A) => {
            let B = te0.fromString(A, "utf8");
            return new Uint8Array(B.buffer, B.byteOffset, B.byteLength / Uint8Array.BYTES_PER_ELEMENT)
        }, "fromUtf8"),
        Hf9 = Wn1((A) => {
            if (typeof A === "string") return ee0(A);
            if (ArrayBuffer.isView(A)) return new Uint8Array(A.buffer, A.byteOffset, A.byteLength / Uint8Array.BYTES_PER_ELEMENT);
            return new Uint8Array(A)
        }, "toUint8Array"),
        zf9 = Wn1((A) => {
            if (typeof A === "string") return A;
            if (typeof A !== "object" || typeof A.byteOffset !== "number" || typeof A.byteLength !== "number") throw new Error("@smithy/util-utf8: toUtf8 encoder function only accepts string | Uint8Array.");
            return te0.fromArrayBuffer(A.buffer, A.byteOffset, A.byteLength).toString("utf8")
        }, "toUtf8")
});
var Z1A = E((B1A) => {
    Object.defineProperty(B1A, "__esModule", {
        value: !0
    });
    B1A.toBase64 = void 0;
    var Ef9 = DZ(),
        Uf9 = nB(),
        wf9 = (A) => {
            let B;
            if (typeof A === "string") B = Uf9.fromUtf8(A);
            else B = A;
            if (typeof B !== "object" || typeof B.byteOffset !== "number" || typeof B.byteLength !== "number") throw new Error("@smithy/util-base64: toBase64 encoder function only accepts string | Uint8Array.");
            return Ef9.fromArrayBuffer(B.buffer, B.byteOffset, B.byteLength).toString("base64")
        };
    B1A.toBase64 = wf9
});
var xp = E((Ft8, SK1) => {
    var {
        defineProperty: D1A,
        getOwnPropertyDescriptor: $f9,
        getOwnPropertyNames: qf9
    } = Object, Nf9 = Object.prototype.hasOwnProperty, Jn1 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of qf9(B))
                if (!Nf9.call(A, D) && D !== Q) D1A(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = $f9(B, D)) || Z.enumerable
                })
        }
        return A
    }, G1A = (A, B, Q) => (Jn1(A, B, "default"), Q && Jn1(Q, B, "default")), Lf9 = (A) => Jn1(D1A({}, "__esModule", {
        value: !0
    }), A), Xn1 = {};
    SK1.exports = Lf9(Xn1);
    G1A(Xn1, re0(), SK1.exports);
    G1A(Xn1, Z1A(), SK1.exports)
});
var Vn1 = E((I1A) => {
    Object.defineProperty(I1A, "__esModule", {
        value: !0
    });
    I1A.ChecksumStream = void 0;
    var Mf9 = xp(),
        Rf9 = W1("stream");
    class F1A extends Rf9.Duplex {
        constructor({
            expectedChecksum: A,
            checksum: B,
            source: Q,
            checksumSourceLocation: Z,
            base64Encoder: D
        }) {
            var G, F;
            super();
            if (typeof Q.pipe === "function") this.source = Q;
            else throw new Error(`@smithy/util-stream: unsupported source type ${(F=(G=Q===null||Q===void 0?void 0:Q.constructor)===null||G===void 0?void 0:G.name)!==null&&F!==void 0?F:Q} in ChecksumStream.`);
            this.base64Encoder = D !== null && D !== void 0 ? D : Mf9.toBase64, this.expectedChecksum = A, this.checksum = B, this.checksumSourceLocation = Z, this.source.pipe(this)
        }
        _read(A) {}
        _write(A, B, Q) {
            try {
                this.checksum.update(A), this.push(A)
            } catch (Z) {
                return Q(Z)
            }
            return Q()
        }
        async _final(A) {
            try {
                let B = await this.checksum.digest(),
                    Q = this.base64Encoder(B);
                if (this.expectedChecksum !== Q) return A(new Error(`Checksum mismatch: expected "${this.expectedChecksum}" but received "${Q}" in response header "${this.checksumSourceLocation}".`))
            } catch (B) {
                return A(B)
            }
            return this.push(null), A()
        }
    }
    I1A.ChecksumStream = F1A
});
var Cy = E((W1A) => {
    Object.defineProperty(W1A, "__esModule", {
        value: !0
    });
    W1A.isBlob = W1A.isReadableStream = void 0;
    var Of9 = (A) => {
        var B;
        return typeof ReadableStream === "function" && (((B = A === null || A === void 0 ? void 0 : A.constructor) === null || B === void 0 ? void 0 : B.name) === ReadableStream.name || A instanceof ReadableStream)
    };
    W1A.isReadableStream = Of9;
    var Tf9 = (A) => {
        var B;
        return typeof Blob === "function" && (((B = A === null || A === void 0 ? void 0 : A.constructor) === null || B === void 0 ? void 0 : B.name) === Blob.name || A instanceof Blob)
    };
    W1A.isBlob = Tf9
});
var C1A = E((V1A) => {
    Object.defineProperty(V1A, "__esModule", {
        value: !0
    });
    V1A.ChecksumStream = void 0;
    var Sf9 = typeof ReadableStream === "function" ? ReadableStream : function() {};
    class X1A extends Sf9 {}
    V1A.ChecksumStream = X1A
});
var E1A = E((H1A) => {
    Object.defineProperty(H1A, "__esModule", {
        value: !0
    });
    H1A.createChecksumStream = void 0;
    var jf9 = xp(),
        yf9 = Cy(),
        kf9 = C1A(),
        _f9 = ({
            expectedChecksum: A,
            checksum: B,
            source: Q,
            checksumSourceLocation: Z,
            base64Encoder: D
        }) => {
            var G, F;
            if (!yf9.isReadableStream(Q)) throw new Error(`@smithy/util-stream: unsupported source type ${(F=(G=Q===null||Q===void 0?void 0:Q.constructor)===null||G===void 0?void 0:G.name)!==null&&F!==void 0?F:Q} in ChecksumStream.`);
            let I = D !== null && D !== void 0 ? D : jf9.toBase64;
            if (typeof TransformStream !== "function") throw new Error("@smithy/util-stream: unable to instantiate ChecksumStream because API unavailable: ReadableStream/TransformStream.");
            let Y = new TransformStream({
                start() {},
                async transform(J, X) {
                    B.update(J), X.enqueue(J)
                },
                async flush(J) {
                    let X = await B.digest(),
                        V = I(X);
                    if (A !== V) {
                        let K = new Error(`Checksum mismatch: expected "${A}" but received "${V}" in response header "${Z}".`);
                        J.error(K)
                    } else J.terminate()
                }
            });
            Q.pipeThrough(Y);
            let W = Y.readable;
            return Object.setPrototypeOf(W, kf9.ChecksumStream.prototype), W
        };
    H1A.createChecksumStream = _f9
});
var w1A = E((U1A) => {
    Object.defineProperty(U1A, "__esModule", {
        value: !0
    });
    U1A.createChecksumStream = ff9;
    var xf9 = Cy(),
        vf9 = Vn1(),
        bf9 = E1A();

    function ff9(A) {
        if (typeof ReadableStream === "function" && xf9.isReadableStream(A.source)) return bf9.createChecksumStream(A);
        return new vf9.ChecksumStream(A)
    }
});
var Kn1 = E((q1A) => {
    Object.defineProperty(q1A, "__esModule", {
        value: !0
    });
    q1A.ByteArrayCollector = void 0;
    class $1A {
        constructor(A) {
            this.allocByteArray = A, this.byteLength = 0, this.byteArrays = []
        }
        push(A) {
            this.byteArrays.push(A), this.byteLength += A.byteLength
        }
        flush() {
            if (this.byteArrays.length === 1) {
                let Q = this.byteArrays[0];
                return this.reset(), Q
            }
            let A = this.allocByteArray(this.byteLength),
                B = 0;
            for (let Q = 0; Q < this.byteArrays.length; ++Q) {
                let Z = this.byteArrays[Q];
                A.set(Z, B), B += Z.byteLength
            }
            return this.reset(), A
        }
        reset() {
            this.byteArrays = [], this.byteLength = 0
        }
    }
    q1A.ByteArrayCollector = $1A
});
var P1A = E((O1A) => {
    Object.defineProperty(O1A, "__esModule", {
        value: !0
    });
    O1A.createBufferedReadable = void 0;
    O1A.createBufferedReadableStream = L1A;
    O1A.merge = M1A;
    O1A.flush = jK1;
    O1A.sizeOf = vp;
    O1A.modeOf = R1A;
    var gf9 = Kn1();

    function L1A(A, B, Q) {
        let Z = A.getReader(),
            D = !1,
            G = 0,
            F = ["", new gf9.ByteArrayCollector((W) => new Uint8Array(W))],
            I = -1,
            Y = async (W) => {
                let {
                    value: J,
                    done: X
                } = await Z.read(), V = J;
                if (X) {
                    if (I !== -1) {
                        let K = jK1(F, I);
                        if (vp(K) > 0) W.enqueue(K)
                    }
                    W.close()
                } else {
                    let K = R1A(V, !1);
                    if (I !== K) {
                        if (I >= 0) W.enqueue(jK1(F, I));
                        I = K
                    }
                    if (I === -1) {
                        W.enqueue(V);
                        return
                    }
                    let C = vp(V);
                    G += C;
                    let H = vp(F[I]);
                    if (C >= B && H === 0) W.enqueue(V);
                    else {
                        let z = M1A(F, I, V);
                        if (!D && G > B * 2) D = !0, Q === null || Q === void 0 || Q.warn(`@smithy/util-stream - stream chunk size ${C} is below threshold of ${B}, automatically buffering.`);
                        if (z >= B) W.enqueue(jK1(F, I));
                        else await Y(W)
                    }
                }
            };
        return new ReadableStream({
            pull: Y
        })
    }
    O1A.createBufferedReadable = L1A;

    function M1A(A, B, Q) {
        switch (B) {
            case 0:
                return A[0] += Q, vp(A[0]);
            case 1:
            case 2:
                return A[B].push(Q), vp(A[B])
        }
    }

    function jK1(A, B) {
        switch (B) {
            case 0:
                let Q = A[0];
                return A[0] = "", Q;
            case 1:
            case 2:
                return A[B].flush()
        }
        throw new Error(`@smithy/util-stream - invalid index ${B} given to flush()`)
    }

    function vp(A) {
        var B, Q;
        return (Q = (B = A === null || A === void 0 ? void 0 : A.byteLength) !== null && B !== void 0 ? B : A === null || A === void 0 ? void 0 : A.length) !== null && Q !== void 0 ? Q : 0
    }

    function R1A(A, B = !0) {
        if (B && typeof Buffer !== "undefined" && A instanceof Buffer) return 2;
        if (A instanceof Uint8Array) return 1;
        if (typeof A === "string") return 0;
        return -1
    }
});
var y1A = E((j1A) => {
    Object.defineProperty(j1A, "__esModule", {
        value: !0
    });
    j1A.createBufferedReadable = nf9;
    var pf9 = W1("node:stream"),
        S1A = Kn1(),
        SO = P1A(),
        if9 = Cy();

    function nf9(A, B, Q) {
        if (if9.isReadableStream(A)) return SO.createBufferedReadableStream(A, B, Q);
        let Z = new pf9.Readable({
                read() {}
            }),
            D = !1,
            G = 0,
            F = ["", new S1A.ByteArrayCollector((Y) => new Uint8Array(Y)), new S1A.ByteArrayCollector((Y) => Buffer.from(new Uint8Array(Y)))],
            I = -1;
        return A.on("data", (Y) => {
            let W = SO.modeOf(Y, !0);
            if (I !== W) {
                if (I >= 0) Z.push(SO.flush(F, I));
                I = W
            }
            if (I === -1) {
                Z.push(Y);
                return
            }
            let J = SO.sizeOf(Y);
            G += J;
            let X = SO.sizeOf(F[I]);
            if (J >= B && X === 0) Z.push(Y);
            else {
                let V = SO.merge(F, I, Y);
                if (!D && G > B * 2) D = !0, Q === null || Q === void 0 || Q.warn(`@smithy/util-stream - stream chunk size ${J} is below threshold of ${B}, automatically buffering.`);
                if (V >= B) Z.push(SO.flush(F, I))
            }
        }), A.on("end", () => {
            if (I !== -1) {
                let Y = SO.flush(F, I);
                if (SO.sizeOf(Y) > 0) Z.push(Y)
            }
            Z.push(null)
        }), Z
    }
});
var x1A = E((k1A) => {
    Object.defineProperty(k1A, "__esModule", {
        value: !0
    });
    k1A.getAwsChunkedEncodingStream = void 0;
    var sf9 = W1("stream"),
        rf9 = (A, B) => {
            let {
                base64Encoder: Q,
                bodyLengthChecker: Z,
                checksumAlgorithmFn: D,
                checksumLocationName: G,
                streamHasher: F
            } = B, I = Q !== void 0 && D !== void 0 && G !== void 0 && F !== void 0, Y = I ? F(D, A) : void 0, W = new sf9.Readable({
                read: () => {}
            });
            return A.on("data", (J) => {
                let X = Z(J) || 0;
                W.push(`${X.toString(16)}\r
`), W.push(J), W.push(`\r
`)
            }), A.on("end", async () => {
                if (W.push(`0\r
`), I) {
                    let J = Q(await Y);
                    W.push(`${G}:${J}\r
`), W.push(`\r
`)
                }
                W.push(null)
            }), W
        };
    k1A.getAwsChunkedEncodingStream = rf9
});
var b1A = E((v1A) => {
    Object.defineProperty(v1A, "__esModule", {
        value: !0
    });
    v1A.headStream = of9;
    async function of9(A, B) {
        var Q;
        let Z = 0,
            D = [],
            G = A.getReader(),
            F = !1;
        while (!F) {
            let {
                done: W,
                value: J
            } = await G.read();
            if (J) D.push(J), Z += (Q = J === null || J === void 0 ? void 0 : J.byteLength) !== null && Q !== void 0 ? Q : 0;
            if (Z >= B) break;
            F = W
        }
        G.releaseLock();
        let I = new Uint8Array(Math.min(B, Z)),
            Y = 0;
        for (let W of D) {
            if (W.byteLength > I.byteLength - Y) {
                I.set(W.subarray(0, I.byteLength - Y), Y);
                break
            } else I.set(W, Y);
            Y += W.length
        }
        return I
    }
});
var u1A = E((h1A) => {
    Object.defineProperty(h1A, "__esModule", {
        value: !0
    });
    h1A.headStream = void 0;
    var ef9 = W1("stream"),
        Ah9 = b1A(),
        Bh9 = Cy(),
        Qh9 = (A, B) => {
            if (Bh9.isReadableStream(A)) return Ah9.headStream(A, B);
            return new Promise((Q, Z) => {
                let D = new f1A;
                D.limit = B, A.pipe(D), A.on("error", (G) => {
                    D.end(), Z(G)
                }), D.on("error", Z), D.on("finish", function() {
                    let G = new Uint8Array(Buffer.concat(this.buffers));
                    Q(G)
                })
            })
        };
    h1A.headStream = Qh9;
    class f1A extends ef9.Writable {
        constructor() {
            super(...arguments);
            this.buffers = [], this.limit = 1 / 0, this.bytesBuffered = 0
        }
        _write(A, B, Q) {
            var Z;
            if (this.buffers.push(A), this.bytesBuffered += (Z = A.byteLength) !== null && Z !== void 0 ? Z : 0, this.bytesBuffered >= this.limit) {
                let D = this.bytesBuffered - this.limit,
                    G = this.buffers[this.buffers.length - 1];
                this.buffers[this.buffers.length - 1] = G.subarray(0, G.byteLength - D), this.emit("finish")
            }
            Q()
        }
    }
});
var r1A = E((Ut8, s1A) => {
    var {
        defineProperty: yK1,
        getOwnPropertyDescriptor: Zh9,
        getOwnPropertyNames: Dh9
    } = Object, Gh9 = Object.prototype.hasOwnProperty, kK1 = (A, B) => yK1(A, "name", {
        value: B,
        configurable: !0
    }), Fh9 = (A, B) => {
        for (var Q in B) yK1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Ih9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Dh9(B))
                if (!Gh9.call(A, D) && D !== Q) yK1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Zh9(B, D)) || Z.enumerable
                })
        }
        return A
    }, Yh9 = (A) => Ih9(yK1({}, "__esModule", {
        value: !0
    }), A), m1A = {};
    Fh9(m1A, {
        AlgorithmId: () => p1A,
        EndpointURLScheme: () => l1A,
        FieldPosition: () => i1A,
        HttpApiKeyAuthLocation: () => c1A,
        HttpAuthLocation: () => d1A,
        IniSectionType: () => n1A,
        RequestHandlerProtocol: () => a1A,
        SMITHY_CONTEXT_KEY: () => Kh9,
        getDefaultClientConfiguration: () => Xh9,
        resolveDefaultRuntimeConfig: () => Vh9
    });
    s1A.exports = Yh9(m1A);
    var d1A = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(d1A || {}),
        c1A = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(c1A || {}),
        l1A = ((A) => {
            return A.HTTP = "http", A.HTTPS = "https", A
        })(l1A || {}),
        p1A = ((A) => {
            return A.MD5 = "md5", A.CRC32 = "crc32", A.CRC32C = "crc32c", A.SHA1 = "sha1", A.SHA256 = "sha256", A
        })(p1A || {}),
        Wh9 = kK1((A) => {
            let B = [];
            if (A.sha256 !== void 0) B.push({
                algorithmId: () => "sha256",
                checksumConstructor: () => A.sha256
            });
            if (A.md5 != null) B.push({
                algorithmId: () => "md5",
                checksumConstructor: () => A.md5
            });
            return {
                addChecksumAlgorithm(Q) {
                    B.push(Q)
                },
                checksumAlgorithms() {
                    return B
                }
            }
        }, "getChecksumConfiguration"),
        Jh9 = kK1((A) => {
            let B = {};
            return A.checksumAlgorithms().forEach((Q) => {
                B[Q.algorithmId()] = Q.checksumConstructor()
            }), B
        }, "resolveChecksumRuntimeConfig"),
        Xh9 = kK1((A) => {
            return Wh9(A)
        }, "getDefaultClientConfiguration"),
        Vh9 = kK1((A) => {
            return Jh9(A)
        }, "resolveDefaultRuntimeConfig"),
        i1A = ((A) => {
            return A[A.HEADER = 0] = "HEADER", A[A.TRAILER = 1] = "TRAILER", A
        })(i1A || {}),
        Kh9 = "__smithy_context",
        n1A = ((A) => {
            return A.PROFILE = "profile", A.SSO_SESSION = "sso-session", A.SERVICES = "services", A
        })(n1A || {}),
        a1A = ((A) => {
            return A.HTTP_0_9 = "http/0.9", A.HTTP_1_0 = "http/1.0", A.TDS_8_0 = "tds/8.0", A
        })(a1A || {})
});
var Q0A = E((wt8, B0A) => {
    var {
        defineProperty: _K1,
        getOwnPropertyDescriptor: Ch9,
        getOwnPropertyNames: Hh9
    } = Object, zh9 = Object.prototype.hasOwnProperty, Hy = (A, B) => _K1(A, "name", {
        value: B,
        configurable: !0
    }), Eh9 = (A, B) => {
        for (var Q in B) _K1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Uh9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Hh9(B))
                if (!zh9.call(A, D) && D !== Q) _K1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Ch9(B, D)) || Z.enumerable
                })
        }
        return A
    }, wh9 = (A) => Uh9(_K1({}, "__esModule", {
        value: !0
    }), A), o1A = {};
    Eh9(o1A, {
        Field: () => Nh9,
        Fields: () => Lh9,
        HttpRequest: () => Mh9,
        HttpResponse: () => Rh9,
        IHttpRequest: () => t1A.HttpRequest,
        getHttpHandlerExtensionConfiguration: () => $h9,
        isValidHostname: () => A0A,
        resolveHttpHandlerRuntimeConfig: () => qh9
    });
    B0A.exports = wh9(o1A);
    var $h9 = Hy((A) => {
            return {
                setHttpHandler(B) {
                    A.httpHandler = B
                },
                httpHandler() {
                    return A.httpHandler
                },
                updateHttpClientConfig(B, Q) {
                    A.httpHandler?.updateHttpClientConfig(B, Q)
                },
                httpHandlerConfigs() {
                    return A.httpHandler.httpHandlerConfigs()
                }
            }
        }, "getHttpHandlerExtensionConfiguration"),
        qh9 = Hy((A) => {
            return {
                httpHandler: A.httpHandler()
            }
        }, "resolveHttpHandlerRuntimeConfig"),
        t1A = r1A(),
        Nh9 = class {
            static {
                Hy(this, "Field")
            }
            constructor({
                name: A,
                kind: B = t1A.FieldPosition.HEADER,
                values: Q = []
            }) {
                this.name = A, this.kind = B, this.values = Q
            }
            add(A) {
                this.values.push(A)
            }
            set(A) {
                this.values = A
            }
            remove(A) {
                this.values = this.values.filter((B) => B !== A)
            }
            toString() {
                return this.values.map((A) => A.includes(",") || A.includes(" ") ? `"${A}"` : A).join(", ")
            }
            get() {
                return this.values
            }
        },
        Lh9 = class {
            constructor({
                fields: A = [],
                encoding: B = "utf-8"
            }) {
                this.entries = {}, A.forEach(this.setField.bind(this)), this.encoding = B
            }
            static {
                Hy(this, "Fields")
            }
            setField(A) {
                this.entries[A.name.toLowerCase()] = A
            }
            getField(A) {
                return this.entries[A.toLowerCase()]
            }
            removeField(A) {
                delete this.entries[A.toLowerCase()]
            }
            getByType(A) {
                return Object.values(this.entries).filter((B) => B.kind === A)
            }
        },
        Mh9 = class A {
            static {
                Hy(this, "HttpRequest")
            }
            constructor(B) {
                this.method = B.method || "GET", this.hostname = B.hostname || "localhost", this.port = B.port, this.query = B.query || {}, this.headers = B.headers || {}, this.body = B.body, this.protocol = B.protocol ? B.protocol.slice(-1) !== ":" ? `${B.protocol}:` : B.protocol : "https:", this.path = B.path ? B.path.charAt(0) !== "/" ? `/${B.path}` : B.path : "/", this.username = B.username, this.password = B.password, this.fragment = B.fragment
            }
            static clone(B) {
                let Q = new A({
                    ...B,
                    headers: {
                        ...B.headers
                    }
                });
                if (Q.query) Q.query = e1A(Q.query);
                return Q
            }
            static isInstance(B) {
                if (!B) return !1;
                let Q = B;
                return "method" in Q && "protocol" in Q && "hostname" in Q && "path" in Q && typeof Q.query === "object" && typeof Q.headers === "object"
            }
            clone() {
                return A.clone(this)
            }
        };

    function e1A(A) {
        return Object.keys(A).reduce((B, Q) => {
            let Z = A[Q];
            return {
                ...B,
                [Q]: Array.isArray(Z) ? [...Z] : Z
            }
        }, {})
    }
    Hy(e1A, "cloneQuery");
    var Rh9 = class {
        static {
            Hy(this, "HttpResponse")
        }
        constructor(A) {
            this.statusCode = A.statusCode, this.reason = A.reason, this.headers = A.headers || {}, this.body = A.body
        }
        static isInstance(A) {
            if (!A) return !1;
            let B = A;
            return typeof B.statusCode === "number" && typeof B.headers === "object"
        }
    };

    function A0A(A) {
        return /^[a-z0-9][a-z0-9\.\-]*[a-z0-9]$/.test(A)
    }
    Hy(A0A, "isValidHostname")
});
var F0A = E((Lt8, G0A) => {
    var {
        defineProperty: xK1,
        getOwnPropertyDescriptor: Oh9,
        getOwnPropertyNames: Th9
    } = Object, Ph9 = Object.prototype.hasOwnProperty, Cn1 = (A, B) => xK1(A, "name", {
        value: B,
        configurable: !0
    }), Sh9 = (A, B) => {
        for (var Q in B) xK1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, jh9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Th9(B))
                if (!Ph9.call(A, D) && D !== Q) xK1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Oh9(B, D)) || Z.enumerable
                })
        }
        return A
    }, yh9 = (A) => jh9(xK1({}, "__esModule", {
        value: !0
    }), A), Z0A = {};
    Sh9(Z0A, {
        escapeUri: () => D0A,
        escapeUriPath: () => _h9
    });
    G0A.exports = yh9(Z0A);
    var D0A = Cn1((A) => encodeURIComponent(A).replace(/[!'()*]/g, kh9), "escapeUri"),
        kh9 = Cn1((A) => `%${A.charCodeAt(0).toString(16).toUpperCase()}`, "hexEncode"),
        _h9 = Cn1((A) => A.split("/").map(D0A).join("/"), "escapeUriPath")
});
var J0A = E((Mt8, W0A) => {
    var {
        defineProperty: vK1,
        getOwnPropertyDescriptor: xh9,
        getOwnPropertyNames: vh9
    } = Object, bh9 = Object.prototype.hasOwnProperty, fh9 = (A, B) => vK1(A, "name", {
        value: B,
        configurable: !0
    }), hh9 = (A, B) => {
        for (var Q in B) vK1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, gh9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of vh9(B))
                if (!bh9.call(A, D) && D !== Q) vK1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = xh9(B, D)) || Z.enumerable
                })
        }
        return A
    }, uh9 = (A) => gh9(vK1({}, "__esModule", {
        value: !0
    }), A), I0A = {};
    hh9(I0A, {
        buildQueryString: () => Y0A
    });
    W0A.exports = uh9(I0A);
    var Hn1 = F0A();

    function Y0A(A) {
        let B = [];
        for (let Q of Object.keys(A).sort()) {
            let Z = A[Q];
            if (Q = Hn1.escapeUri(Q), Array.isArray(Z))
                for (let D = 0, G = Z.length; D < G; D++) B.push(`${Q}=${Hn1.escapeUri(Z[D])}`);
            else {
                let D = Q;
                if (Z || typeof Z === "string") D += `=${Hn1.escapeUri(Z)}`;
                B.push(D)
            }
        }
        return B.join("&")
    }
    fh9(Y0A, "buildQueryString")
});
var _3 = E((Rt8, M0A) => {
    var {
        create: mh9,
        defineProperty: Z91,
        getOwnPropertyDescriptor: dh9,
        getOwnPropertyNames: ch9,
        getPrototypeOf: lh9
    } = Object, ph9 = Object.prototype.hasOwnProperty, k3 = (A, B) => Z91(A, "name", {
        value: B,
        configurable: !0
    }), ih9 = (A, B) => {
        for (var Q in B) Z91(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, H0A = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of ch9(B))
                if (!ph9.call(A, D) && D !== Q) Z91(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = dh9(B, D)) || Z.enumerable
                })
        }
        return A
    }, nh9 = (A, B, Q) => (Q = A != null ? mh9(lh9(A)) : {}, H0A(B || !A || !A.__esModule ? Z91(Q, "default", {
        value: A,
        enumerable: !0
    }) : Q, A)), ah9 = (A) => H0A(Z91({}, "__esModule", {
        value: !0
    }), A), z0A = {};
    ih9(z0A, {
        DEFAULT_REQUEST_TIMEOUT: () => N0A,
        NodeHttp2Handler: () => Dg9,
        NodeHttpHandler: () => Ag9,
        streamCollector: () => Fg9
    });
    M0A.exports = ah9(z0A);
    var E0A = Q0A(),
        U0A = J0A(),
        zn1 = W1("http"),
        En1 = W1("https"),
        sh9 = ["ECONNRESET", "EPIPE", "ETIMEDOUT"],
        w0A = k3((A) => {
            let B = {};
            for (let Q of Object.keys(A)) {
                let Z = A[Q];
                B[Q] = Array.isArray(Z) ? Z.join(",") : Z
            }
            return B
        }, "getTransformedHeaders"),
        KV = {
            setTimeout: (A, B) => setTimeout(A, B),
            clearTimeout: (A) => clearTimeout(A)
        },
        X0A = 1000,
        rh9 = k3((A, B, Q = 0) => {
            if (!Q) return -1;
            let Z = k3((D) => {
                let G = KV.setTimeout(() => {
                        A.destroy(), B(Object.assign(new Error(`Socket timed out without establishing a connection within ${Q} ms`), {
                            name: "TimeoutError"
                        }))
                    }, Q - D),
                    F = k3((I) => {
                        if (I?.connecting) I.on("connect", () => {
                            KV.clearTimeout(G)
                        });
                        else KV.clearTimeout(G)
                    }, "doWithSocket");
                if (A.socket) F(A.socket);
                else A.on("socket", F)
            }, "registerTimeout");
            if (Q < 2000) return Z(0), 0;
            return KV.setTimeout(Z.bind(null, X0A), X0A)
        }, "setConnectionTimeout"),
        oh9 = 3000,
        th9 = k3((A, {
            keepAlive: B,
            keepAliveMsecs: Q
        }, Z = oh9) => {
            if (B !== !0) return -1;
            let D = k3(() => {
                if (A.socket) A.socket.setKeepAlive(B, Q || 0);
                else A.on("socket", (G) => {
                    G.setKeepAlive(B, Q || 0)
                })
            }, "registerListener");
            if (Z === 0) return D(), 0;
            return KV.setTimeout(D, Z)
        }, "setSocketKeepAlive"),
        V0A = 3000,
        eh9 = k3((A, B, Q = N0A) => {
            let Z = k3((D) => {
                let G = Q - D,
                    F = k3(() => {
                        A.destroy(), B(Object.assign(new Error(`Connection timed out after ${Q} ms`), {
                            name: "TimeoutError"
                        }))
                    }, "onTimeout");
                if (A.socket) A.socket.setTimeout(G, F), A.on("close", () => A.socket?.removeListener("timeout", F));
                else A.setTimeout(G, F)
            }, "registerTimeout");
            if (0 < Q && Q < 6000) return Z(0), 0;
            return KV.setTimeout(Z.bind(null, Q === 0 ? 0 : V0A), V0A)
        }, "setSocketTimeout"),
        $0A = W1("stream"),
        K0A = 6000;
    async function Un1(A, B, Q = K0A) {
        let Z = B.headers ?? {},
            D = Z.Expect || Z.expect,
            G = -1,
            F = !0;
        if (D === "100-continue") F = await Promise.race([new Promise((I) => {
            G = Number(KV.setTimeout(() => I(!0), Math.max(K0A, Q)))
        }), new Promise((I) => {
            A.on("continue", () => {
                KV.clearTimeout(G), I(!0)
            }), A.on("response", () => {
                KV.clearTimeout(G), I(!1)
            }), A.on("error", () => {
                KV.clearTimeout(G), I(!1)
            })
        })]);
        if (F) q0A(A, B.body)
    }
    k3(Un1, "writeRequestBody");

    function q0A(A, B) {
        if (B instanceof $0A.Readable) {
            B.pipe(A);
            return
        }
        if (B) {
            if (Buffer.isBuffer(B) || typeof B === "string") {
                A.end(B);
                return
            }
            let Q = B;
            if (typeof Q === "object" && Q.buffer && typeof Q.byteOffset === "number" && typeof Q.byteLength === "number") {
                A.end(Buffer.from(Q.buffer, Q.byteOffset, Q.byteLength));
                return
            }
            A.end(Buffer.from(B));
            return
        }
        A.end()
    }
    k3(q0A, "writeBody");
    var N0A = 0,
        Ag9 = class A {
            constructor(B) {
                this.socketWarningTimestamp = 0, this.metadata = {
                    handlerProtocol: "http/1.1"
                }, this.configProvider = new Promise((Q, Z) => {
                    if (typeof B === "function") B().then((D) => {
                        Q(this.resolveDefaultConfig(D))
                    }).catch(Z);
                    else Q(this.resolveDefaultConfig(B))
                })
            }
            static {
                k3(this, "NodeHttpHandler")
            }
            static create(B) {
                if (typeof B?.handle === "function") return B;
                return new A(B)
            }
            static checkSocketUsage(B, Q, Z = console) {
                let {
                    sockets: D,
                    requests: G,
                    maxSockets: F
                } = B;
                if (typeof F !== "number" || F === 1 / 0) return Q;
                let I = 15000;
                if (Date.now() - I < Q) return Q;
                if (D && G)
                    for (let Y in D) {
                        let W = D[Y]?.length ?? 0,
                            J = G[Y]?.length ?? 0;
                        if (W >= F && J >= 2 * F) return Z?.warn?.(`@smithy/node-http-handler:WARN - socket usage at capacity=${W} and ${J} additional requests are enqueued.
See https://docs.aws.amazon.com/sdk-for-javascript/v3/developer-guide/node-configuring-maxsockets.html
or increase socketAcquisitionWarningTimeout=(millis) in the NodeHttpHandler config.`), Date.now()
                    }
                return Q
            }
            resolveDefaultConfig(B) {
                let {
                    requestTimeout: Q,
                    connectionTimeout: Z,
                    socketTimeout: D,
                    socketAcquisitionWarningTimeout: G,
                    httpAgent: F,
                    httpsAgent: I
                } = B || {}, Y = !0, W = 50;
                return {
                    connectionTimeout: Z,
                    requestTimeout: Q ?? D,
                    socketAcquisitionWarningTimeout: G,
                    httpAgent: (() => {
                        if (F instanceof zn1.Agent || typeof F?.destroy === "function") return F;
                        return new zn1.Agent({
                            keepAlive: !0,
                            maxSockets: 50,
                            ...F
                        })
                    })(),
                    httpsAgent: (() => {
                        if (I instanceof En1.Agent || typeof I?.destroy === "function") return I;
                        return new En1.Agent({
                            keepAlive: !0,
                            maxSockets: 50,
                            ...I
                        })
                    })(),
                    logger: console
                }
            }
            destroy() {
                this.config?.httpAgent?.destroy(), this.config?.httpsAgent?.destroy()
            }
            async handle(B, {
                abortSignal: Q
            } = {}) {
                if (!this.config) this.config = await this.configProvider;
                return new Promise((Z, D) => {
                    let G = void 0,
                        F = [],
                        I = k3(async (N) => {
                            await G, F.forEach(KV.clearTimeout), Z(N)
                        }, "resolve"),
                        Y = k3(async (N) => {
                            await G, F.forEach(KV.clearTimeout), D(N)
                        }, "reject");
                    if (!this.config) throw new Error("Node HTTP request handler config is not resolved");
                    if (Q?.aborted) {
                        let N = new Error("Request aborted");
                        N.name = "AbortError", Y(N);
                        return
                    }
                    let W = B.protocol === "https:",
                        J = W ? this.config.httpsAgent : this.config.httpAgent;
                    F.push(KV.setTimeout(() => {
                        this.socketWarningTimestamp = A.checkSocketUsage(J, this.socketWarningTimestamp, this.config.logger)
                    }, this.config.socketAcquisitionWarningTimeout ?? (this.config.requestTimeout ?? 2000) + (this.config.connectionTimeout ?? 1000)));
                    let X = U0A.buildQueryString(B.query || {}),
                        V = void 0;
                    if (B.username != null || B.password != null) {
                        let N = B.username ?? "",
                            R = B.password ?? "";
                        V = `${N}:${R}`
                    }
                    let K = B.path;
                    if (X) K += `?${X}`;
                    if (B.fragment) K += `#${B.fragment}`;
                    let C = B.hostname ?? "";
                    if (C[0] === "[" && C.endsWith("]")) C = B.hostname.slice(1, -1);
                    else C = B.hostname;
                    let H = {
                            headers: B.headers,
                            host: C,
                            method: B.method,
                            path: K,
                            port: B.port,
                            agent: J,
                            auth: V
                        },
                        $ = (W ? En1.request : zn1.request)(H, (N) => {
                            let R = new E0A.HttpResponse({
                                statusCode: N.statusCode || -1,
                                reason: N.statusMessage,
                                headers: w0A(N.headers),
                                body: N
                            });
                            I({
                                response: R
                            })
                        });
                    if ($.on("error", (N) => {
                            if (sh9.includes(N.code)) Y(Object.assign(N, {
                                name: "TimeoutError"
                            }));
                            else Y(N)
                        }), Q) {
                        let N = k3(() => {
                            $.destroy();
                            let R = new Error("Request aborted");
                            R.name = "AbortError", Y(R)
                        }, "onAbort");
                        if (typeof Q.addEventListener === "function") {
                            let R = Q;
                            R.addEventListener("abort", N, {
                                once: !0
                            }), $.once("close", () => R.removeEventListener("abort", N))
                        } else Q.onabort = N
                    }
                    F.push(rh9($, Y, this.config.connectionTimeout)), F.push(eh9($, Y, this.config.requestTimeout));
                    let L = H.agent;
                    if (typeof L === "object" && "keepAlive" in L) F.push(th9($, {
                        keepAlive: L.keepAlive,
                        keepAliveMsecs: L.keepAliveMsecs
                    }));
                    G = Un1($, B, this.config.requestTimeout).catch((N) => {
                        return F.forEach(KV.clearTimeout), D(N)
                    })
                })
            }
            updateHttpClientConfig(B, Q) {
                this.config = void 0, this.configProvider = this.configProvider.then((Z) => {
                    return {
                        ...Z,
                        [B]: Q
                    }
                })
            }
            httpHandlerConfigs() {
                return this.config ?? {}
            }
        },
        C0A = W1("http2"),
        Bg9 = nh9(W1("http2")),
        Qg9 = class {
            constructor(A) {
                this.sessions = [], this.sessions = A ?? []
            }
            static {
                k3(this, "NodeHttp2ConnectionPool")
            }
            poll() {
                if (this.sessions.length > 0) return this.sessions.shift()
            }
            offerLast(A) {
                this.sessions.push(A)
            }
            contains(A) {
                return this.sessions.includes(A)
            }
            remove(A) {
                this.sessions = this.sessions.filter((B) => B !== A)
            } [Symbol.iterator]() {
                return this.sessions[Symbol.iterator]()
            }
            destroy(A) {
                for (let B of this.sessions)
                    if (B === A) {
                        if (!B.destroyed) B.destroy()
                    }
            }
        },
        Zg9 = class {
            constructor(A) {
                if (this.sessionCache = new Map, this.config = A, this.config.maxConcurrency && this.config.maxConcurrency <= 0) throw new RangeError("maxConcurrency must be greater than zero.")
            }
            static {
                k3(this, "NodeHttp2ConnectionManager")
            }
            lease(A, B) {
                let Q = this.getUrlString(A),
                    Z = this.sessionCache.get(Q);
                if (Z) {
                    let I = Z.poll();
                    if (I && !this.config.disableConcurrency) return I
                }
                let D = Bg9.default.connect(Q);
                if (this.config.maxConcurrency) D.settings({
                    maxConcurrentStreams: this.config.maxConcurrency
                }, (I) => {
                    if (I) throw new Error("Fail to set maxConcurrentStreams to " + this.config.maxConcurrency + "when creating new session for " + A.destination.toString())
                });
                D.unref();
                let G = k3(() => {
                    D.destroy(), this.deleteSession(Q, D)
                }, "destroySessionCb");
                if (D.on("goaway", G), D.on("error", G), D.on("frameError", G), D.on("close", () => this.deleteSession(Q, D)), B.requestTimeout) D.setTimeout(B.requestTimeout, G);
                let F = this.sessionCache.get(Q) || new Qg9;
                return F.offerLast(D), this.sessionCache.set(Q, F), D
            }
            deleteSession(A, B) {
                let Q = this.sessionCache.get(A);
                if (!Q) return;
                if (!Q.contains(B)) return;
                Q.remove(B), this.sessionCache.set(A, Q)
            }
            release(A, B) {
                let Q = this.getUrlString(A);
                this.sessionCache.get(Q)?.offerLast(B)
            }
            destroy() {
                for (let [A, B] of this.sessionCache) {
                    for (let Q of B) {
                        if (!Q.destroyed) Q.destroy();
                        B.remove(Q)
                    }
                    this.sessionCache.delete(A)
                }
            }
            setMaxConcurrentStreams(A) {
                if (A && A <= 0) throw new RangeError("maxConcurrentStreams must be greater than zero.");
                this.config.maxConcurrency = A
            }
            setDisableConcurrentStreams(A) {
                this.config.disableConcurrency = A
            }
            getUrlString(A) {
                return A.destination.toString()
            }
        },
        Dg9 = class A {
            constructor(B) {
                this.metadata = {
                    handlerProtocol: "h2"
                }, this.connectionManager = new Zg9({}), this.configProvider = new Promise((Q, Z) => {
                    if (typeof B === "function") B().then((D) => {
                        Q(D || {})
                    }).catch(Z);
                    else Q(B || {})
                })
            }
            static {
                k3(this, "NodeHttp2Handler")
            }
            static create(B) {
                if (typeof B?.handle === "function") return B;
                return new A(B)
            }
            destroy() {
                this.connectionManager.destroy()
            }
            async handle(B, {
                abortSignal: Q
            } = {}) {
                if (!this.config) {
                    if (this.config = await this.configProvider, this.connectionManager.setDisableConcurrentStreams(this.config.disableConcurrentStreams || !1), this.config.maxConcurrentStreams) this.connectionManager.setMaxConcurrentStreams(this.config.maxConcurrentStreams)
                }
                let {
                    requestTimeout: Z,
                    disableConcurrentStreams: D
                } = this.config;
                return new Promise((G, F) => {
                    let I = !1,
                        Y = void 0,
                        W = k3(async (b) => {
                            await Y, G(b)
                        }, "resolve"),
                        J = k3(async (b) => {
                            await Y, F(b)
                        }, "reject");
                    if (Q?.aborted) {
                        I = !0;
                        let b = new Error("Request aborted");
                        b.name = "AbortError", J(b);
                        return
                    }
                    let {
                        hostname: X,
                        method: V,
                        port: K,
                        protocol: C,
                        query: H
                    } = B, z = "";
                    if (B.username != null || B.password != null) {
                        let b = B.username ?? "",
                            y = B.password ?? "";
                        z = `${b}:${y}@`
                    }
                    let $ = `${C}//${z}${X}${K?`:${K}`:""}`,
                        L = {
                            destination: new URL($)
                        },
                        N = this.connectionManager.lease(L, {
                            requestTimeout: this.config?.sessionTimeout,
                            disableConcurrentStreams: D || !1
                        }),
                        R = k3((b) => {
                            if (D) this.destroySession(N);
                            I = !0, J(b)
                        }, "rejectWithDestroy"),
                        O = U0A.buildQueryString(H || {}),
                        P = B.path;
                    if (O) P += `?${O}`;
                    if (B.fragment) P += `#${B.fragment}`;
                    let j = N.request({
                        ...B.headers,
                        [C0A.constants.HTTP2_HEADER_PATH]: P,
                        [C0A.constants.HTTP2_HEADER_METHOD]: V
                    });
                    if (N.ref(), j.on("response", (b) => {
                            let y = new E0A.HttpResponse({
                                statusCode: b[":status"] || -1,
                                headers: w0A(b),
                                body: j
                            });
                            if (I = !0, W({
                                    response: y
                                }), D) N.close(), this.connectionManager.deleteSession($, N)
                        }), Z) j.setTimeout(Z, () => {
                        j.close();
                        let b = new Error(`Stream timed out because of no activity for ${Z} ms`);
                        b.name = "TimeoutError", R(b)
                    });
                    if (Q) {
                        let b = k3(() => {
                            j.close();
                            let y = new Error("Request aborted");
                            y.name = "AbortError", R(y)
                        }, "onAbort");
                        if (typeof Q.addEventListener === "function") {
                            let y = Q;
                            y.addEventListener("abort", b, {
                                once: !0
                            }), j.once("close", () => y.removeEventListener("abort", b))
                        } else Q.onabort = b
                    }
                    j.on("frameError", (b, y, c) => {
                        R(new Error(`Frame type id ${b} in stream id ${c} has failed with code ${y}.`))
                    }), j.on("error", R), j.on("aborted", () => {
                        R(new Error(`HTTP/2 stream is abnormally aborted in mid-communication with result code ${j.rstCode}.`))
                    }), j.on("close", () => {
                        if (N.unref(), D) N.destroy();
                        if (!I) R(new Error("Unexpected error: http2 request did not get a response"))
                    }), Y = Un1(j, B, Z)
                })
            }
            updateHttpClientConfig(B, Q) {
                this.config = void 0, this.configProvider = this.configProvider.then((Z) => {
                    return {
                        ...Z,
                        [B]: Q
                    }
                })
            }
            httpHandlerConfigs() {
                return this.config ?? {}
            }
            destroySession(B) {
                if (!B.destroyed) B.destroy()
            }
        },
        Gg9 = class extends $0A.Writable {
            constructor() {
                super(...arguments);
                this.bufferedBytes = []
            }
            static {
                k3(this, "Collector")
            }
            _write(A, B, Q) {
                this.bufferedBytes.push(A), Q()
            }
        },
        Fg9 = k3((A) => {
            if (Ig9(A)) return L0A(A);
            return new Promise((B, Q) => {
                let Z = new Gg9;
                A.pipe(Z), A.on("error", (D) => {
                    Z.end(), Q(D)
                }), Z.on("error", Q), Z.on("finish", function() {
                    let D = new Uint8Array(Buffer.concat(this.bufferedBytes));
                    B(D)
                })
            })
        }, "streamCollector"),
        Ig9 = k3((A) => typeof ReadableStream === "function" && A instanceof ReadableStream, "isReadableStreamInstance");
    async function L0A(A) {
        let B = [],
            Q = A.getReader(),
            Z = !1,
            D = 0;
        while (!Z) {
            let {
                done: I,
                value: Y
            } = await Q.read();
            if (Y) B.push(Y), D += Y.length;
            Z = I
        }
        let G = new Uint8Array(D),
            F = 0;
        for (let I of B) G.set(I, F), F += I.length;
        return G
    }
    k3(L0A, "collectReadableStream")
});
var x0A = E((St8, _0A) => {
    var {
        defineProperty: bK1,
        getOwnPropertyDescriptor: Yg9,
        getOwnPropertyNames: Wg9
    } = Object, Jg9 = Object.prototype.hasOwnProperty, fK1 = (A, B) => bK1(A, "name", {
        value: B,
        configurable: !0
    }), Xg9 = (A, B) => {
        for (var Q in B) bK1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Vg9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Wg9(B))
                if (!Jg9.call(A, D) && D !== Q) bK1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Yg9(B, D)) || Z.enumerable
                })
        }
        return A
    }, Kg9 = (A) => Vg9(bK1({}, "__esModule", {
        value: !0
    }), A), R0A = {};
    Xg9(R0A, {
        AlgorithmId: () => S0A,
        EndpointURLScheme: () => P0A,
        FieldPosition: () => j0A,
        HttpApiKeyAuthLocation: () => T0A,
        HttpAuthLocation: () => O0A,
        IniSectionType: () => y0A,
        RequestHandlerProtocol: () => k0A,
        SMITHY_CONTEXT_KEY: () => Ug9,
        getDefaultClientConfiguration: () => zg9,
        resolveDefaultRuntimeConfig: () => Eg9
    });
    _0A.exports = Kg9(R0A);
    var O0A = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(O0A || {}),
        T0A = ((A) => {
            return A.HEADER = "header", A.QUERY = "query", A
        })(T0A || {}),
        P0A = ((A) => {
            return A.HTTP = "http", A.HTTPS = "https", A
        })(P0A || {}),
        S0A = ((A) => {
            return A.MD5 = "md5", A.CRC32 = "crc32", A.CRC32C = "crc32c", A.SHA1 = "sha1", A.SHA256 = "sha256", A
        })(S0A || {}),
        Cg9 = fK1((A) => {
            let B = [];
            if (A.sha256 !== void 0) B.push({
                algorithmId: () => "sha256",
                checksumConstructor: () => A.sha256
            });
            if (A.md5 != null) B.push({
                algorithmId: () => "md5",
                checksumConstructor: () => A.md5
            });
            return {
                addChecksumAlgorithm(Q) {
                    B.push(Q)
                },
                checksumAlgorithms() {
                    return B
                }
            }
        }, "getChecksumConfiguration"),
        Hg9 = fK1((A) => {
            let B = {};
            return A.checksumAlgorithms().forEach((Q) => {
                B[Q.algorithmId()] = Q.checksumConstructor()
            }), B
        }, "resolveChecksumRuntimeConfig"),
        zg9 = fK1((A) => {
            return Cg9(A)
        }, "getDefaultClientConfiguration"),
        Eg9 = fK1((A) => {
            return Hg9(A)
        }, "resolveDefaultRuntimeConfig"),
        j0A = ((A) => {
            return A[A.HEADER = 0] = "HEADER", A[A.TRAILER = 1] = "TRAILER", A
        })(j0A || {}),
        Ug9 = "__smithy_context",
        y0A = ((A) => {
            return A.PROFILE = "profile", A.SSO_SESSION = "sso-session", A.SERVICES = "services", A
        })(y0A || {}),
        k0A = ((A) => {
            return A.HTTP_0_9 = "http/0.9", A.HTTP_1_0 = "http/1.0", A.TDS_8_0 = "tds/8.0", A
        })(k0A || {})
});
var u0A = E((jt8, g0A) => {
    var {
        defineProperty: hK1,
        getOwnPropertyDescriptor: wg9,
        getOwnPropertyNames: $g9
    } = Object, qg9 = Object.prototype.hasOwnProperty, zy = (A, B) => hK1(A, "name", {
        value: B,
        configurable: !0
    }), Ng9 = (A, B) => {
        for (var Q in B) hK1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Lg9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of $g9(B))
                if (!qg9.call(A, D) && D !== Q) hK1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = wg9(B, D)) || Z.enumerable
                })
        }
        return A
    }, Mg9 = (A) => Lg9(hK1({}, "__esModule", {
        value: !0
    }), A), v0A = {};
    Ng9(v0A, {
        Field: () => Tg9,
        Fields: () => Pg9,
        HttpRequest: () => Sg9,
        HttpResponse: () => jg9,
        IHttpRequest: () => b0A.HttpRequest,
        getHttpHandlerExtensionConfiguration: () => Rg9,
        isValidHostname: () => h0A,
        resolveHttpHandlerRuntimeConfig: () => Og9
    });
    g0A.exports = Mg9(v0A);
    var Rg9 = zy((A) => {
            return {
                setHttpHandler(B) {
                    A.httpHandler = B
                },
                httpHandler() {
                    return A.httpHandler
                },
                updateHttpClientConfig(B, Q) {
                    A.httpHandler?.updateHttpClientConfig(B, Q)
                },
                httpHandlerConfigs() {
                    return A.httpHandler.httpHandlerConfigs()
                }
            }
        }, "getHttpHandlerExtensionConfiguration"),
        Og9 = zy((A) => {
            return {
                httpHandler: A.httpHandler()
            }
        }, "resolveHttpHandlerRuntimeConfig"),
        b0A = x0A(),
        Tg9 = class {
            static {
                zy(this, "Field")
            }
            constructor({
                name: A,
                kind: B = b0A.FieldPosition.HEADER,
                values: Q = []
            }) {
                this.name = A, this.kind = B, this.values = Q
            }
            add(A) {
                this.values.push(A)
            }
            set(A) {
                this.values = A
            }
            remove(A) {
                this.values = this.values.filter((B) => B !== A)
            }
            toString() {
                return this.values.map((A) => A.includes(",") || A.includes(" ") ? `"${A}"` : A).join(", ")
            }
            get() {
                return this.values
            }
        },
        Pg9 = class {
            constructor({
                fields: A = [],
                encoding: B = "utf-8"
            }) {
                this.entries = {}, A.forEach(this.setField.bind(this)), this.encoding = B
            }
            static {
                zy(this, "Fields")
            }
            setField(A) {
                this.entries[A.name.toLowerCase()] = A
            }
            getField(A) {
                return this.entries[A.toLowerCase()]
            }
            removeField(A) {
                delete this.entries[A.toLowerCase()]
            }
            getByType(A) {
                return Object.values(this.entries).filter((B) => B.kind === A)
            }
        },
        Sg9 = class A {
            static {
                zy(this, "HttpRequest")
            }
            constructor(B) {
                this.method = B.method || "GET", this.hostname = B.hostname || "localhost", this.port = B.port, this.query = B.query || {}, this.headers = B.headers || {}, this.body = B.body, this.protocol = B.protocol ? B.protocol.slice(-1) !== ":" ? `${B.protocol}:` : B.protocol : "https:", this.path = B.path ? B.path.charAt(0) !== "/" ? `/${B.path}` : B.path : "/", this.username = B.username, this.password = B.password, this.fragment = B.fragment
            }
            static clone(B) {
                let Q = new A({
                    ...B,
                    headers: {
                        ...B.headers
                    }
                });
                if (Q.query) Q.query = f0A(Q.query);
                return Q
            }
            static isInstance(B) {
                if (!B) return !1;
                let Q = B;
                return "method" in Q && "protocol" in Q && "hostname" in Q && "path" in Q && typeof Q.query === "object" && typeof Q.headers === "object"
            }
            clone() {
                return A.clone(this)
            }
        };

    function f0A(A) {
        return Object.keys(A).reduce((B, Q) => {
            let Z = A[Q];
            return {
                ...B,
                [Q]: Array.isArray(Z) ? [...Z] : Z
            }
        }, {})
    }
    zy(f0A, "cloneQuery");
    var jg9 = class {
        static {
            zy(this, "HttpResponse")
        }
        constructor(A) {
            this.statusCode = A.statusCode, this.reason = A.reason, this.headers = A.headers || {}, this.body = A.body
        }
        static isInstance(A) {
            if (!A) return !1;
            let B = A;
            return typeof B.statusCode === "number" && typeof B.headers === "object"
        }
    };

    function h0A(A) {
        return /^[a-z0-9][a-z0-9\.\-]*[a-z0-9]$/.test(A)
    }
    zy(h0A, "isValidHostname")
});
var l0A = E((xt8, c0A) => {
    var {
        defineProperty: gK1,
        getOwnPropertyDescriptor: yg9,
        getOwnPropertyNames: kg9
    } = Object, _g9 = Object.prototype.hasOwnProperty, wn1 = (A, B) => gK1(A, "name", {
        value: B,
        configurable: !0
    }), xg9 = (A, B) => {
        for (var Q in B) gK1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, vg9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of kg9(B))
                if (!_g9.call(A, D) && D !== Q) gK1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = yg9(B, D)) || Z.enumerable
                })
        }
        return A
    }, bg9 = (A) => vg9(gK1({}, "__esModule", {
        value: !0
    }), A), m0A = {};
    xg9(m0A, {
        escapeUri: () => d0A,
        escapeUriPath: () => hg9
    });
    c0A.exports = bg9(m0A);
    var d0A = wn1((A) => encodeURIComponent(A).replace(/[!'()*]/g, fg9), "escapeUri"),
        fg9 = wn1((A) => `%${A.charCodeAt(0).toString(16).toUpperCase()}`, "hexEncode"),
        hg9 = wn1((A) => A.split("/").map(d0A).join("/"), "escapeUriPath")
});
var a0A = E((vt8, n0A) => {
    var {
        defineProperty: uK1,
        getOwnPropertyDescriptor: gg9,
        getOwnPropertyNames: ug9
    } = Object, mg9 = Object.prototype.hasOwnProperty, dg9 = (A, B) => uK1(A, "name", {
        value: B,
        configurable: !0
    }), cg9 = (A, B) => {
        for (var Q in B) uK1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, lg9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of ug9(B))
                if (!mg9.call(A, D) && D !== Q) uK1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = gg9(B, D)) || Z.enumerable
                })
        }
        return A
    }, pg9 = (A) => lg9(uK1({}, "__esModule", {
        value: !0
    }), A), p0A = {};
    cg9(p0A, {
        buildQueryString: () => i0A
    });
    n0A.exports = pg9(p0A);
    var $n1 = l0A();

    function i0A(A) {
        let B = [];
        for (let Q of Object.keys(A).sort()) {
            let Z = A[Q];
            if (Q = $n1.escapeUri(Q), Array.isArray(Z))
                for (let D = 0, G = Z.length; D < G; D++) B.push(`${Q}=${$n1.escapeUri(Z[D])}`);
            else {
                let D = Q;
                if (Z || typeof Z === "string") D += `=${$n1.escapeUri(Z)}`;
                B.push(D)
            }
        }
        return B.join("&")
    }
    dg9(i0A, "buildQueryString")
});
var QAA = E((bt8, BAA) => {
    var {
        defineProperty: dK1,
        getOwnPropertyDescriptor: ig9,
        getOwnPropertyNames: ng9
    } = Object, ag9 = Object.prototype.hasOwnProperty, zN = (A, B) => dK1(A, "name", {
        value: B,
        configurable: !0
    }), sg9 = (A, B) => {
        for (var Q in B) dK1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, rg9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of ng9(B))
                if (!ag9.call(A, D) && D !== Q) dK1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = ig9(B, D)) || Z.enumerable
                })
        }
        return A
    }, og9 = (A) => rg9(dK1({}, "__esModule", {
        value: !0
    }), A), r0A = {};
    sg9(r0A, {
        FetchHttpHandler: () => eg9,
        keepAliveSupport: () => mK1,
        streamCollector: () => Bu9
    });
    BAA.exports = og9(r0A);
    var s0A = u0A(),
        tg9 = a0A();

    function qn1(A, B) {
        return new Request(A, B)
    }
    zN(qn1, "createRequest");

    function o0A(A = 0) {
        return new Promise((B, Q) => {
            if (A) setTimeout(() => {
                let Z = new Error(`Request did not complete within ${A} ms`);
                Z.name = "TimeoutError", Q(Z)
            }, A)
        })
    }
    zN(o0A, "requestTimeout");
    var mK1 = {
            supported: void 0
        },
        eg9 = class A {
            static {
                zN(this, "FetchHttpHandler")
            }
            static create(B) {
                if (typeof B?.handle === "function") return B;
                return new A(B)
            }
            constructor(B) {
                if (typeof B === "function") this.configProvider = B().then((Q) => Q || {});
                else this.config = B ?? {}, this.configProvider = Promise.resolve(this.config);
                if (mK1.supported === void 0) mK1.supported = Boolean(typeof Request !== "undefined" && "keepalive" in qn1("https://[::1]"))
            }
            destroy() {}
            async handle(B, {
                abortSignal: Q
            } = {}) {
                if (!this.config) this.config = await this.configProvider;
                let Z = this.config.requestTimeout,
                    D = this.config.keepAlive === !0,
                    G = this.config.credentials;
                if (Q?.aborted) {
                    let $ = new Error("Request aborted");
                    return $.name = "AbortError", Promise.reject($)
                }
                let F = B.path,
                    I = tg9.buildQueryString(B.query || {});
                if (I) F += `?${I}`;
                if (B.fragment) F += `#${B.fragment}`;
                let Y = "";
                if (B.username != null || B.password != null) {
                    let $ = B.username ?? "",
                        L = B.password ?? "";
                    Y = `${$}:${L}@`
                }
                let {
                    port: W,
                    method: J
                } = B, X = `${B.protocol}//${Y}${B.hostname}${W?`:${W}`:""}${F}`, V = J === "GET" || J === "HEAD" ? void 0 : B.body, K = {
                    body: V,
                    headers: new Headers(B.headers),
                    method: J,
                    credentials: G
                };
                if (this.config?.cache) K.cache = this.config.cache;
                if (V) K.duplex = "half";
                if (typeof AbortController !== "undefined") K.signal = Q;
                if (mK1.supported) K.keepalive = D;
                if (typeof this.config.requestInit === "function") Object.assign(K, this.config.requestInit(B));
                let C = zN(() => {}, "removeSignalEventListener"),
                    H = qn1(X, K),
                    z = [fetch(H).then(($) => {
                        let L = $.headers,
                            N = {};
                        for (let O of L.entries()) N[O[0]] = O[1];
                        if ($.body == null) return $.blob().then((O) => ({
                            response: new s0A.HttpResponse({
                                headers: N,
                                reason: $.statusText,
                                statusCode: $.status,
                                body: O
                            })
                        }));
                        return {
                            response: new s0A.HttpResponse({
                                headers: N,
                                reason: $.statusText,
                                statusCode: $.status,
                                body: $.body
                            })
                        }
                    }), o0A(Z)];
                if (Q) z.push(new Promise(($, L) => {
                    let N = zN(() => {
                        let R = new Error("Request aborted");
                        R.name = "AbortError", L(R)
                    }, "onAbort");
                    if (typeof Q.addEventListener === "function") {
                        let R = Q;
                        R.addEventListener("abort", N, {
                            once: !0
                        }), C = zN(() => R.removeEventListener("abort", N), "removeSignalEventListener")
                    } else Q.onabort = N
                }));
                return Promise.race(z).finally(C)
            }
            updateHttpClientConfig(B, Q) {
                this.config = void 0, this.configProvider = this.configProvider.then((Z) => {
                    return Z[B] = Q, Z
                })
            }
            httpHandlerConfigs() {
                return this.config ?? {}
            }
        },
        Au9 = xp(),
        Bu9 = zN(async (A) => {
            if (typeof Blob === "function" && A instanceof Blob || A.constructor?.name === "Blob") {
                if (Blob.prototype.arrayBuffer !== void 0) return new Uint8Array(await A.arrayBuffer());
                return t0A(A)
            }
            return e0A(A)
        }, "streamCollector");
    async function t0A(A) {
        let B = await AAA(A),
            Q = Au9.fromBase64(B);
        return new Uint8Array(Q)
    }
    zN(t0A, "collectBlob");
    async function e0A(A) {
        let B = [],
            Q = A.getReader(),
            Z = !1,
            D = 0;
        while (!Z) {
            let {
                done: I,
                value: Y
            } = await Q.read();
            if (Y) B.push(Y), D += Y.length;
            Z = I
        }
        let G = new Uint8Array(D),
            F = 0;
        for (let I of B) G.set(I, F), F += I.length;
        return G
    }
    zN(e0A, "collectStream");

    function AAA(A) {
        return new Promise((B, Q) => {
            let Z = new FileReader;
            Z.onloadend = () => {
                if (Z.readyState !== 2) return Q(new Error("Reader aborted too early"));
                let D = Z.result ?? "",
                    G = D.indexOf(","),
                    F = G > -1 ? G + 1 : D.length;
                B(D.substring(F))
            }, Z.onabort = () => Q(new Error("Read aborted")), Z.onerror = () => Q(Z.error), Z.readAsDataURL(A)
        })
    }
    zN(AAA, "readToBase64")
});
var Ey = E((ft8, YAA) => {
    var {
        defineProperty: cK1,
        getOwnPropertyDescriptor: Qu9,
        getOwnPropertyNames: Zu9
    } = Object, Du9 = Object.prototype.hasOwnProperty, ZAA = (A, B) => cK1(A, "name", {
        value: B,
        configurable: !0
    }), Gu9 = (A, B) => {
        for (var Q in B) cK1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Fu9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Zu9(B))
                if (!Du9.call(A, D) && D !== Q) cK1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Qu9(B, D)) || Z.enumerable
                })
        }
        return A
    }, Iu9 = (A) => Fu9(cK1({}, "__esModule", {
        value: !0
    }), A), DAA = {};
    Gu9(DAA, {
        fromHex: () => FAA,
        toHex: () => IAA
    });
    YAA.exports = Iu9(DAA);
    var GAA = {},
        Nn1 = {};
    for (let A = 0; A < 256; A++) {
        let B = A.toString(16).toLowerCase();
        if (B.length === 1) B = `0${B}`;
        GAA[A] = B, Nn1[B] = A
    }

    function FAA(A) {
        if (A.length % 2 !== 0) throw new Error("Hex encoded strings must have an even number length");
        let B = new Uint8Array(A.length / 2);
        for (let Q = 0; Q < A.length; Q += 2) {
            let Z = A.slice(Q, Q + 2).toLowerCase();
            if (Z in Nn1) B[Q / 2] = Nn1[Z];
            else throw new Error(`Cannot decode unrecognized sequence ${Z} as hexadecimal`)
        }
        return B
    }
    ZAA(FAA, "fromHex");

    function IAA(A) {
        let B = "";
        for (let Q = 0; Q < A.byteLength; Q++) B += GAA[A[Q]];
        return B
    }
    ZAA(IAA, "toHex")
});
var CAA = E((VAA) => {
    Object.defineProperty(VAA, "__esModule", {
        value: !0
    });
    VAA.sdkStreamMixin = void 0;
    var Yu9 = QAA(),
        Wu9 = xp(),
        Ju9 = Ey(),
        Xu9 = nB(),
        WAA = Cy(),
        JAA = "The stream has already been transformed.",
        Vu9 = (A) => {
            var B, Q;
            if (!XAA(A) && !WAA.isReadableStream(A)) {
                let F = ((Q = (B = A === null || A === void 0 ? void 0 : A.__proto__) === null || B === void 0 ? void 0 : B.constructor) === null || Q === void 0 ? void 0 : Q.name) || A;
                throw new Error(`Unexpected stream implementation, expect Blob or ReadableStream, got ${F}`)
            }
            let Z = !1,
                D = async () => {
                    if (Z) throw new Error(JAA);
                    return Z = !0, await Yu9.streamCollector(A)
                }, G = (F) => {
                    if (typeof F.stream !== "function") throw new Error(`Cannot transform payload Blob to web stream. Please make sure the Blob.stream() is polyfilled.
If you are using React Native, this API is not yet supported, see: https://react-native.canny.io/feature-requests/p/fetch-streaming-body`);
                    return F.stream()
                };
            return Object.assign(A, {
                transformToByteArray: D,
                transformToString: async (F) => {
                    let I = await D();
                    if (F === "base64") return Wu9.toBase64(I);
                    else if (F === "hex") return Ju9.toHex(I);
                    else if (F === void 0 || F === "utf8" || F === "utf-8") return Xu9.toUtf8(I);
                    else if (typeof TextDecoder === "function") return new TextDecoder(F).decode(I);
                    else throw new Error("TextDecoder is not available, please make sure polyfill is provided.")
                },
                transformToWebStream: () => {
                    if (Z) throw new Error(JAA);
                    if (Z = !0, XAA(A)) return G(A);
                    else if (WAA.isReadableStream(A)) return A;
                    else throw new Error(`Cannot transform payload to web stream, got ${A}`)
                }
            })
        };
    VAA.sdkStreamMixin = Vu9;
    var XAA = (A) => typeof Blob === "function" && A instanceof Blob
});
var UAA = E((zAA) => {
    Object.defineProperty(zAA, "__esModule", {
        value: !0
    });
    zAA.sdkStreamMixin = void 0;
    var Ku9 = _3(),
        Cu9 = DZ(),
        Ln1 = W1("stream"),
        Hu9 = CAA(),
        HAA = "The stream has already been transformed.",
        zu9 = (A) => {
            var B, Q;
            if (!(A instanceof Ln1.Readable)) try {
                return Hu9.sdkStreamMixin(A)
            } catch (G) {
                let F = ((Q = (B = A === null || A === void 0 ? void 0 : A.__proto__) === null || B === void 0 ? void 0 : B.constructor) === null || Q === void 0 ? void 0 : Q.name) || A;
                throw new Error(`Unexpected stream implementation, expect Stream.Readable instance, got ${F}`)
            }
            let Z = !1,
                D = async () => {
                    if (Z) throw new Error(HAA);
                    return Z = !0, await Ku9.streamCollector(A)
                };
            return Object.assign(A, {
                transformToByteArray: D,
                transformToString: async (G) => {
                    let F = await D();
                    if (G === void 0 || Buffer.isEncoding(G)) return Cu9.fromArrayBuffer(F.buffer, F.byteOffset, F.byteLength).toString(G);
                    else return new TextDecoder(G).decode(F)
                },
                transformToWebStream: () => {
                    if (Z) throw new Error(HAA);
                    if (A.readableFlowing !== null) throw new Error("The stream has been consumed by other callbacks.");
                    if (typeof Ln1.Readable.toWeb !== "function") throw new Error("Readable.toWeb() is not supported. Please ensure a polyfill is available.");
                    return Z = !0, Ln1.Readable.toWeb(A)
                }
            })
        };
    zAA.sdkStreamMixin = zu9
});
var $AA = E((wAA) => {
    Object.defineProperty(wAA, "__esModule", {
        value: !0
    });
    wAA.splitStream = Eu9;
    async function Eu9(A) {
        if (typeof A.stream === "function") A = A.stream();
        return A.tee()
    }
});
var MAA = E((LAA) => {
    Object.defineProperty(LAA, "__esModule", {
        value: !0
    });
    LAA.splitStream = $u9;
    var qAA = W1("stream"),
        wu9 = $AA(),
        NAA = Cy();
    async function $u9(A) {
        if (NAA.isReadableStream(A) || NAA.isBlob(A)) return wu9.splitStream(A);
        let B = new qAA.PassThrough,
            Q = new qAA.PassThrough;
        return A.pipe(B), A.pipe(Q), [B, Q]
    }
});
var wy = E((dt8, UN) => {
    var {
        defineProperty: lK1,
        getOwnPropertyDescriptor: Nu9,
        getOwnPropertyNames: Lu9
    } = Object, Mu9 = Object.prototype.hasOwnProperty, On1 = (A, B) => lK1(A, "name", {
        value: B,
        configurable: !0
    }), Ru9 = (A, B) => {
        for (var Q in B) lK1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Mn1 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Lu9(B))
                if (!Mu9.call(A, D) && D !== Q) lK1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Nu9(B, D)) || Z.enumerable
                })
        }
        return A
    }, Uy = (A, B, Q) => (Mn1(A, B, "default"), Q && Mn1(Q, B, "default")), Ou9 = (A) => Mn1(lK1({}, "__esModule", {
        value: !0
    }), A), EN = {};
    Ru9(EN, {
        Uint8ArrayBlobAdapter: () => Rn1
    });
    UN.exports = Ou9(EN);
    var RAA = xp(),
        OAA = nB();

    function TAA(A, B = "utf-8") {
        if (B === "base64") return RAA.toBase64(A);
        return OAA.toUtf8(A)
    }
    On1(TAA, "transformToString");

    function PAA(A, B) {
        if (B === "base64") return Rn1.mutate(RAA.fromBase64(A));
        return Rn1.mutate(OAA.fromUtf8(A))
    }
    On1(PAA, "transformFromString");
    var Rn1 = class A extends Uint8Array {
        static {
            On1(this, "Uint8ArrayBlobAdapter")
        }
        static fromString(B, Q = "utf-8") {
            switch (typeof B) {
                case "string":
                    return PAA(B, Q);
                default:
                    throw new Error(`Unsupported conversion from ${typeof B} to Uint8ArrayBlobAdapter.`)
            }
        }
        static mutate(B) {
            return Object.setPrototypeOf(B, A.prototype), B
        }
        transformToString(B = "utf-8") {
            return TAA(this, B)
        }
    };
    Uy(EN, Vn1(), UN.exports);
    Uy(EN, w1A(), UN.exports);
    Uy(EN, y1A(), UN.exports);
    Uy(EN, x1A(), UN.exports);
    Uy(EN, u1A(), UN.exports);
    Uy(EN, UAA(), UN.exports);
    Uy(EN, MAA(), UN.exports);
    Uy(EN, Cy(), UN.exports)
});
var bQ = E((ct8, xAA) => {
    var {
        defineProperty: Pn1,
        getOwnPropertyDescriptor: Tu9,
        getOwnPropertyNames: Pu9
    } = Object, Su9 = Object.prototype.hasOwnProperty, ju9 = (A, B) => {
        for (var Q in B) Pn1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, yu9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Pu9(B))
                if (!Su9.call(A, D) && D !== Q) Pn1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Tu9(B, D)) || Z.enumerable
                })
        }
        return A
    }, ku9 = (A) => yu9(Pn1({}, "__esModule", {
        value: !0
    }), A), SAA = {};
    ju9(SAA, {
        ErrorSchema: () => _AA,
        ListSchema: () => Sn1,
        MapSchema: () => jn1,
        NormalizedSchema: () => pu9,
        OperationSchema: () => kAA,
        SCHEMA: () => pD,
        Schema: () => bp,
        SimpleSchema: () => yn1,
        StructureSchema: () => pK1,
        TypeRegistry: () => Hh,
        deref: () => D91,
        deserializerMiddlewareOption: () => jAA,
        error: () => cu9,
        getSchemaSerdePlugin: () => hu9,
        list: () => gu9,
        map: () => uu9,
        op: () => mu9,
        serializerMiddlewareOption: () => yAA,
        sim: () => lu9,
        struct: () => du9
    });
    xAA.exports = ku9(SAA);
    var D91 = (A) => {
            if (typeof A === "function") return A();
            return A
        },
        _u9 = Ch(),
        xu9 = C5(),
        vu9 = (A) => (B, Q) => async (Z) => {
            let {
                response: D
            } = await B(Z), {
                operationSchema: G
            } = xu9.getSmithyContext(Q);
            try {
                let F = await A.protocol.deserializeResponse(G, {
                    ...A,
                    ...Q
                }, D);
                return {
                    response: D,
                    output: F
                }
            } catch (F) {
                if (Object.defineProperty(F, "$response", {
                        value: D
                    }), !("$metadata" in F)) {
                    try {
                        F.message += `
  Deserialization error: to see the raw response, inspect the hidden field {error}.$response on this object.`
                    } catch (Y) {
                        if (!Q.logger || Q.logger?.constructor?.name === "NoOpLogger") console.warn("Deserialization error: to see the raw response, inspect the hidden field {error}.$response on this object.");
                        else Q.logger?.warn?.("Deserialization error: to see the raw response, inspect the hidden field {error}.$response on this object.")
                    }
                    if (typeof F.$responseBodyText !== "undefined") {
                        if (F.$response) F.$response.body = F.$responseBodyText
                    }
                    try {
                        if (_u9.HttpResponse.isInstance(D)) {
                            let {
                                headers: Y = {}
                            } = D, W = Object.entries(Y);
                            F.$metadata = {
                                httpStatusCode: D.statusCode,
                                requestId: Tn1(/^x-[\w-]+-request-?id$/, W),
                                extendedRequestId: Tn1(/^x-[\w-]+-id-2$/, W),
                                cfId: Tn1(/^x-[\w-]+-cf-id$/, W)
                            }
                        }
                    } catch (Y) {}
                }
                throw F
            }
        }, Tn1 = (A, B) => {
            return (B.find(([Q]) => {
                return Q.match(A)
            }) || [void 0, void 0])[1]
        }, bu9 = C5(), fu9 = (A) => (B, Q) => async (Z) => {
            let {
                operationSchema: D
            } = bu9.getSmithyContext(Q), G = Q.endpointV2?.url && A.urlParser ? async () => A.urlParser(Q.endpointV2.url): A.endpoint, F = await A.protocol.serializeRequest(D, Z.input, {
                ...A,
                ...Q,
                endpoint: G
            });
            return B({
                ...Z,
                request: F
            })
        }, jAA = {
            name: "deserializerMiddleware",
            step: "deserialize",
            tags: ["DESERIALIZER"],
            override: !0
        }, yAA = {
            name: "serializerMiddleware",
            step: "serialize",
            tags: ["SERIALIZER"],
            override: !0
        };

    function hu9(A) {
        return {
            applyToStack: (B) => {
                B.add(fu9(A), yAA), B.add(vu9(A), jAA), A.protocol.setSerdeContext(A)
            }
        }
    }
    var Hh = class A {
            constructor(B, Q = new Map) {
                this.namespace = B, this.schemas = Q
            }
            static {
                this.registries = new Map
            }
            static
            for (B) {
                if (!A.registries.has(B)) A.registries.set(B, new A(B));
                return A.registries.get(B)
            }
            register(B, Q) {
                let Z = this.normalizeShapeId(B);
                A.for(this.getNamespace(B)).schemas.set(Z, Q)
            }
            getSchema(B) {
                let Q = this.normalizeShapeId(B);
                if (!this.schemas.has(Q)) throw new Error(`@smithy/core/schema - schema not found for ${Q}`);
                return this.schemas.get(Q)
            }
            getBaseException() {
                for (let [B, Q] of this.schemas.entries())
                    if (B.startsWith("smithy.ts.sdk.synthetic.") && B.endsWith("ServiceException")) return Q;
                return
            }
            find(B) {
                return [...this.schemas.values()].find(B)
            }
            destroy() {
                A.registries.delete(this.namespace), this.schemas.clear()
            }
            normalizeShapeId(B) {
                if (B.includes("#")) return B;
                return this.namespace + "#" + B
            }
            getNamespace(B) {
                return this.normalizeShapeId(B).split("#")[0]
            }
        },
        bp = class {
            constructor(A, B) {
                this.name = A, this.traits = B
            }
        },
        Sn1 = class extends bp {
            constructor(A, B, Q) {
                super(A, B);
                this.name = A, this.traits = B, this.valueSchema = Q
            }
        };

    function gu9(A, B, Q = {}, Z) {
        let D = new Sn1(A + "#" + B, Q, typeof Z === "function" ? Z() : Z);
        return Hh.for(A).register(B, D), D
    }
    var jn1 = class extends bp {
        constructor(A, B, Q, Z) {
            super(A, B);
            this.name = A, this.traits = B, this.keySchema = Q, this.valueSchema = Z
        }
    };

    function uu9(A, B, Q = {}, Z, D) {
        let G = new jn1(A + "#" + B, Q, Z, typeof D === "function" ? D() : D);
        return Hh.for(A).register(B, G), G
    }
    var kAA = class extends bp {
        constructor(A, B, Q, Z) {
            super(A, B);
            this.name = A, this.traits = B, this.input = Q, this.output = Z
        }
    };

    function mu9(A, B, Q = {}, Z, D) {
        let G = new kAA(A + "#" + B, Q, Z, D);
        return Hh.for(A).register(B, G), G
    }
    var pK1 = class extends bp {
        constructor(A, B, Q, Z) {
            super(A, B);
            this.name = A, this.traits = B, this.memberNames = Q, this.memberList = Z, this.members = {};
            for (let D = 0; D < Q.length; ++D) this.members[Q[D]] = Array.isArray(Z[D]) ? Z[D] : [Z[D], 0]
        }
    };

    function du9(A, B, Q, Z, D) {
        let G = new pK1(A + "#" + B, Q, Z, D);
        return Hh.for(A).register(B, G), G
    }
    var _AA = class extends pK1 {
        constructor(A, B, Q, Z, D) {
            super(A, B, Q, Z);
            this.name = A, this.traits = B, this.memberNames = Q, this.memberList = Z, this.ctor = D
        }
    };

    function cu9(A, B, Q = {}, Z, D, G) {
        let F = new _AA(A + "#" + B, Q, Z, D, G);
        return Hh.for(A).register(B, F), F
    }
    var pD = {
            BLOB: 21,
            STREAMING_BLOB: 42,
            BOOLEAN: 2,
            STRING: 0,
            NUMERIC: 1,
            BIG_INTEGER: 17,
            BIG_DECIMAL: 19,
            DOCUMENT: 15,
            TIMESTAMP_DEFAULT: 4,
            TIMESTAMP_DATE_TIME: 5,
            TIMESTAMP_HTTP_DATE: 6,
            TIMESTAMP_EPOCH_SECONDS: 7,
            LIST_MODIFIER: 64,
            MAP_MODIFIER: 128
        },
        yn1 = class extends bp {
            constructor(A, B, Q) {
                super(A, Q);
                this.name = A, this.schemaRef = B, this.traits = Q
            }
        };

    function lu9(A, B, Q, Z) {
        let D = new yn1(A + "#" + B, Q, Z);
        return Hh.for(A).register(B, D), D
    }
    var pu9 = class A {
        constructor(B, Q) {
            this.ref = B, this.memberName = Q;
            let Z = [],
                D = B,
                G = B;
            this._isMemberSchema = !1;
            while (Array.isArray(D)) Z.push(D[1]), D = D[0], G = D91(D), this._isMemberSchema = !0;
            if (Z.length > 0) {
                this.memberTraits = {};
                for (let F = Z.length - 1; F >= 0; --F) {
                    let I = Z[F];
                    Object.assign(this.memberTraits, A.translateTraits(I))
                }
            } else this.memberTraits = 0;
            if (G instanceof A) {
                this.name = G.name, this.traits = G.traits, this._isMemberSchema = G._isMemberSchema, this.schema = G.schema, this.memberTraits = Object.assign({}, G.getMemberTraits(), this.getMemberTraits()), this.normalizedTraits = void 0, this.ref = G.ref, this.memberName = Q ?? G.memberName;
                return
            }
            if (this.schema = D91(G), this.schema && typeof this.schema === "object") this.traits = this.schema?.traits ?? {};
            else this.traits = 0;
            if (this.name = (typeof this.schema === "object" ? this.schema?.name : void 0) ?? this.memberName ?? this.getSchemaName(), this._isMemberSchema && !Q) throw new Error(`@smithy/core/schema - NormalizedSchema member schema ${this.getName(!0)} must initialize with memberName argument.`)
        }
        static of (B, Q) {
            if (B instanceof A) return B;
            return new A(B, Q)
        }
        static translateTraits(B) {
            if (typeof B === "object") return B;
            B = B | 0;
            let Q = {};
            if ((B & 1) === 1) Q.httpLabel = 1;
            if ((B >> 1 & 1) === 1) Q.idempotent = 1;
            if ((B >> 2 & 1) === 1) Q.idempotencyToken = 1;
            if ((B >> 3 & 1) === 1) Q.sensitive = 1;
            if ((B >> 4 & 1) === 1) Q.httpPayload = 1;
            if ((B >> 5 & 1) === 1) Q.httpResponseCode = 1;
            if ((B >> 6 & 1) === 1) Q.httpQueryParams = 1;
            return Q
        }
        static memberFrom(B, Q) {
            if (B instanceof A) return B.memberName = Q, B._isMemberSchema = !0, B;
            return new A(B, Q)
        }
        getSchema() {
            if (this.schema instanceof A) return this.schema = this.schema.getSchema();
            if (this.schema instanceof yn1) return D91(this.schema.schemaRef);
            return D91(this.schema)
        }
        getName(B = !1) {
            if (!B) {
                if (this.name && this.name.includes("#")) return this.name.split("#")[1]
            }
            return this.name || void 0
        }
        getMemberName() {
            if (!this.isMemberSchema()) throw new Error(`@smithy/core/schema - cannot get member name on non-member schema: ${this.getName(!0)}`);
            return this.memberName
        }
        isMemberSchema() {
            return this._isMemberSchema
        }
        isUnitSchema() {
            return this.getSchema() === "unit"
        }
        isListSchema() {
            let B = this.getSchema();
            if (typeof B === "number") return B >= pD.LIST_MODIFIER && B < pD.MAP_MODIFIER;
            return B instanceof Sn1
        }
        isMapSchema() {
            let B = this.getSchema();
            if (typeof B === "number") return B >= pD.MAP_MODIFIER && B <= 255;
            return B instanceof jn1
        }
        isDocumentSchema() {
            return this.getSchema() === pD.DOCUMENT
        }
        isStructSchema() {
            let B = this.getSchema();
            return B !== null && typeof B === "object" && "members" in B || B instanceof pK1
        }
        isBlobSchema() {
            return this.getSchema() === pD.BLOB || this.getSchema() === pD.STREAMING_BLOB
        }
        isTimestampSchema() {
            let B = this.getSchema();
            return typeof B === "number" && B >= pD.TIMESTAMP_DEFAULT && B <= pD.TIMESTAMP_EPOCH_SECONDS
        }
        isStringSchema() {
            return this.getSchema() === pD.STRING
        }
        isBooleanSchema() {
            return this.getSchema() === pD.BOOLEAN
        }
        isNumericSchema() {
            return this.getSchema() === pD.NUMERIC
        }
        isBigIntegerSchema() {
            return this.getSchema() === pD.BIG_INTEGER
        }
        isBigDecimalSchema() {
            return this.getSchema() === pD.BIG_DECIMAL
        }
        isStreaming() {
            if (!!this.getMergedTraits().streaming) return !0;
            return this.getSchema() === pD.STREAMING_BLOB
        }
        getMergedTraits() {
            if (this.normalizedTraits) return this.normalizedTraits;
            return this.normalizedTraits = {
                ...this.getOwnTraits(),
                ...this.getMemberTraits()
            }, this.normalizedTraits
        }
        getMemberTraits() {
            return A.translateTraits(this.memberTraits)
        }
        getOwnTraits() {
            return A.translateTraits(this.traits)
        }
        getKeySchema() {
            if (this.isDocumentSchema()) return A.memberFrom([pD.DOCUMENT, 0], "key");
            if (!this.isMapSchema()) throw new Error(`@smithy/core/schema - cannot get key schema for non-map schema: ${this.getName(!0)}`);
            let B = this.getSchema();
            if (typeof B === "number") return A.memberFrom([63 & B, 0], "key");
            return A.memberFrom([B.keySchema, 0], "key")
        }
        getValueSchema() {
            let B = this.getSchema();
            if (typeof B === "number") {
                if (this.isMapSchema()) return A.memberFrom([63 & B, 0], "value");
                else if (this.isListSchema()) return A.memberFrom([63 & B, 0], "member")
            }
            if (B && typeof B === "object") {
                if (this.isStructSchema()) throw new Error(`cannot call getValueSchema() with StructureSchema ${this.getName(!0)}`);
                let Q = B;
                if ("valueSchema" in Q) {
                    if (this.isMapSchema()) return A.memberFrom([Q.valueSchema, 0], "value");
                    else if (this.isListSchema()) return A.memberFrom([Q.valueSchema, 0], "member")
                }
            }
            if (this.isDocumentSchema()) return A.memberFrom([pD.DOCUMENT, 0], "value");
            throw new Error(`@smithy/core/schema - the schema ${this.getName(!0)} does not have a value member.`)
        }
        getMemberSchema(B) {
            if (this.isStructSchema()) {
                let Q = this.getSchema();
                if (!(B in Q.members)) throw new Error(`@smithy/core/schema - the schema ${this.getName(!0)} does not have a member with name=${B}.`);
                return A.memberFrom(Q.members[B], B)
            }
            if (this.isDocumentSchema()) return A.memberFrom([pD.DOCUMENT, 0], B);
            throw new Error(`@smithy/core/schema - the schema ${this.getName(!0)} does not have members.`)
        }
        getMemberSchemas() {
            let {
                schema: B
            } = this, Q = B;
            if (!Q || typeof Q !== "object") return {};
            if ("members" in Q) {
                let Z = {};
                for (let D of Q.memberNames) Z[D] = this.getMemberSchema(D);
                return Z
            }
            return {}
        }* structIterator() {
            if (this.isUnitSchema()) return;
            if (!this.isStructSchema()) throw new Error("@smithy/core/schema - cannot acquire structIterator on non-struct schema.");
            let B = this.getSchema();
            for (let Q = 0; Q < B.memberNames.length; ++Q) yield [B.memberNames[Q], A.memberFrom([B.memberList[Q], 0], B.memberNames[Q])]
        }
        getSchemaName() {
            let B = this.getSchema();
            if (typeof B === "number") {
                let Q = 63 & B,
                    Z = 192 & B,
                    D = Object.entries(pD).find(([, G]) => {
                        return G === Q
                    })?.[0] ?? "Unknown";
                switch (Z) {
                    case pD.MAP_MODIFIER:
                        return `${D}Map`;
                    case pD.LIST_MODIFIER:
                        return `${D}List`;
                    case 0:
                        return D
                }
            }
            return "Unknown"
        }
    }
});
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
var pAA = E((cAA) => {
    Object.defineProperty(cAA, "__esModule", {
        value: !0
    });
    cAA.fromBase64 = void 0;
    var fm9 = DZ(),
        hm9 = /^[A-Za-z0-9+/]*={0,2}$/,
        gm9 = (A) => {
            if (A.length * 3 % 4 !== 0) throw new TypeError("Incorrect padding on base64 string.");
            if (!hm9.exec(A)) throw new TypeError("Invalid base64 string.");
            let B = fm9.fromString(A, "base64");
            return new Uint8Array(B.buffer, B.byteOffset, B.byteLength)
        };
    cAA.fromBase64 = gm9
});
var aAA = E((iAA) => {
    Object.defineProperty(iAA, "__esModule", {
        value: !0
    });
    iAA.toBase64 = void 0;
    var um9 = DZ(),
        mm9 = nB(),
        dm9 = (A) => {
            let B;
            if (typeof A === "string") B = mm9.fromUtf8(A);
            else B = A;
            if (typeof B !== "object" || typeof B.byteOffset !== "number" || typeof B.byteLength !== "number") throw new Error("@smithy/util-base64: toBase64 encoder function only accepts string | Uint8Array.");
            return um9.fromArrayBuffer(B.buffer, B.byteOffset, B.byteLength).toString("base64")
        };
    iAA.toBase64 = dm9
});
var cn1 = E((Be8, aK1) => {
    var {
        defineProperty: sAA,
        getOwnPropertyDescriptor: cm9,
        getOwnPropertyNames: lm9
    } = Object, pm9 = Object.prototype.hasOwnProperty, mn1 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of lm9(B))
                if (!pm9.call(A, D) && D !== Q) sAA(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = cm9(B, D)) || Z.enumerable
                })
        }
        return A
    }, rAA = (A, B, Q) => (mn1(A, B, "default"), Q && mn1(Q, B, "default")), im9 = (A) => mn1(sAA({}, "__esModule", {
        value: !0
    }), A), dn1 = {};
    aK1.exports = im9(dn1);
    rAA(dn1, pAA(), aK1.exports);
    rAA(dn1, aAA(), aK1.exports)
});
var T6 = E((Qe8, Y2A) => {
    var {
        defineProperty: nn1,
        getOwnPropertyDescriptor: nm9,
        getOwnPropertyNames: am9
    } = Object, sm9 = Object.prototype.hasOwnProperty, rm9 = (A, B) => {
        for (var Q in B) nn1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, om9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of am9(B))
                if (!sm9.call(A, D) && D !== Q) nn1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = nm9(B, D)) || Z.enumerable
                })
        }
        return A
    }, tm9 = (A) => om9(nn1({}, "__esModule", {
        value: !0
    }), A), Q2A = {};
    rm9(Q2A, {
        FromStringShapeDeserializer: () => F2A,
        HttpBindingProtocol: () => Bd9,
        HttpInterceptingShapeDeserializer: () => Yd9,
        HttpInterceptingShapeSerializer: () => Jd9,
        RequestBuilder: () => G2A,
        RpcProtocol: () => Zd9,
        ToStringShapeSerializer: () => I2A,
        collectBody: () => mp,
        determineTimestampFormat: () => an1,
        extendedEncodeURIComponent: () => V91,
        requestBuilder: () => Gd9,
        resolvedPath: () => D2A
    });
    Y2A.exports = tm9(Q2A);
    var ln1 = wy(),
        mp = async (A = new Uint8Array, B) => {
            if (A instanceof Uint8Array) return ln1.Uint8ArrayBlobAdapter.mutate(A);
            if (!A) return ln1.Uint8ArrayBlobAdapter.mutate(new Uint8Array);
            let Q = B.streamCollector(A);
            return ln1.Uint8ArrayBlobAdapter.mutate(await Q)
        };

    function V91(A) {
        return encodeURIComponent(A).replace(/[!'()*]/g, function(B) {
            return "%" + B.charCodeAt(0).toString(16).toUpperCase()
        })
    }
    var J91 = bQ(),
        em9 = Ch(),
        sK1 = bQ(),
        oAA = K6(),
        tAA = Ch(),
        Ad9 = wy(),
        Z2A = class {
            constructor(A) {
                this.options = A
            }
            getRequestType() {
                return tAA.HttpRequest
            }
            getResponseType() {
                return tAA.HttpResponse
            }
            setSerdeContext(A) {
                if (this.serdeContext = A, this.serializer.setSerdeContext(A), this.deserializer.setSerdeContext(A), this.getPayloadCodec()) this.getPayloadCodec().setSerdeContext(A)
            }
            updateServiceEndpoint(A, B) {
                if ("url" in B) {
                    A.protocol = B.url.protocol, A.hostname = B.url.hostname, A.port = B.url.port ? Number(B.url.port) : void 0, A.path = B.url.pathname, A.fragment = B.url.hash || void 0, A.username = B.url.username || void 0, A.password = B.url.password || void 0;
                    for (let [Q, Z] of B.url.searchParams.entries()) {
                        if (!A.query) A.query = {};
                        A.query[Q] = Z
                    }
                    return A
                } else return A.protocol = B.protocol, A.hostname = B.hostname, A.port = B.port ? Number(B.port) : void 0, A.path = B.path, A.query = {
                    ...B.query
                }, A
            }
            setHostPrefix(A, B, Q) {
                let Z = sK1.NormalizedSchema.of(B),
                    D = sK1.NormalizedSchema.of(B.input);
                if (Z.getMergedTraits().endpoint) {
                    let G = Z.getMergedTraits().endpoint?.[0];
                    if (typeof G === "string") {
                        let F = [...D.structIterator()].filter(([, I]) => I.getMergedTraits().hostLabel);
                        for (let [I] of F) {
                            let Y = Q[I];
                            if (typeof Y !== "string") throw new Error(`@smithy/core/schema - ${I} in input must be a string as hostLabel.`);
                            G = G.replace(`{${I}}`, Y)
                        }
                        A.hostname = G + A.hostname
                    }
                }
            }
            deserializeMetadata(A) {
                return {
                    httpStatusCode: A.statusCode,
                    requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
                    extendedRequestId: A.headers["x-amz-id-2"],
                    cfId: A.headers["x-amz-cf-id"]
                }
            }
            async deserializeHttpMessage(A, B, Q, Z, D) {
                let G;
                if (Z instanceof Set) G = D;
                else G = Z;
                let F = this.deserializer,
                    I = sK1.NormalizedSchema.of(A),
                    Y = [];
                for (let [W, J] of I.structIterator()) {
                    let X = J.getMemberTraits();
                    if (X.httpPayload) {
                        if (J.isStreaming())
                            if (J.isStructSchema()) {
                                let C = this.serdeContext;
                                if (!C.eventStreamMarshaller) throw new Error("@smithy/core - HttpProtocol: eventStreamMarshaller missing in serdeContext.");
                                let H = J.getMemberSchemas();
                                G[W] = C.eventStreamMarshaller.deserialize(Q.body, async (z) => {
                                    let $ = Object.keys(z).find((L) => {
                                        return L !== "__type"
                                    }) ?? "";
                                    if ($ in H) {
                                        let L = H[$];
                                        return {
                                            [$]: await F.read(L, z[$].body)
                                        }
                                    } else return {
                                        $unknown: z
                                    }
                                })
                            } else G[W] = Ad9.sdkStreamMixin(Q.body);
                        else if (Q.body) {
                            let K = await mp(Q.body, B);
                            if (K.byteLength > 0) G[W] = await F.read(J, K)
                        }
                    } else if (X.httpHeader) {
                        let V = String(X.httpHeader).toLowerCase(),
                            K = Q.headers[V];
                        if (K != null)
                            if (J.isListSchema()) {
                                let C = J.getValueSchema(),
                                    H;
                                if (C.isTimestampSchema() && C.getSchema() === sK1.SCHEMA.TIMESTAMP_DEFAULT) H = oAA.splitEvery(K, ",", 2);
                                else H = oAA.splitHeader(K);
                                let z = [];
                                for (let $ of H) z.push(await F.read([C, {
                                    httpHeader: V
                                }], $.trim()));
                                G[W] = z
                            } else G[W] = await F.read(J, K)
                    } else if (X.httpPrefixHeaders !== void 0) {
                        G[W] = {};
                        for (let [V, K] of Object.entries(Q.headers))
                            if (V.startsWith(X.httpPrefixHeaders)) G[W][V.slice(X.httpPrefixHeaders.length)] = await F.read([J.getValueSchema(), {
                                httpHeader: V
                            }], K)
                    } else if (X.httpResponseCode) G[W] = Q.statusCode;
                    else Y.push(W)
                }
                return Y
            }
        },
        Bd9 = class extends Z2A {
            async serializeRequest(A, B, Q) {
                let Z = this.serializer,
                    D = {},
                    G = {},
                    F = await Q.endpoint(),
                    I = J91.NormalizedSchema.of(A?.input),
                    Y = I.getSchema(),
                    W = !1,
                    J, X = new em9.HttpRequest({
                        protocol: "",
                        hostname: "",
                        port: void 0,
                        path: "",
                        fragment: void 0,
                        query: D,
                        headers: G,
                        body: void 0
                    });
                if (F) {
                    this.updateServiceEndpoint(X, F), this.setHostPrefix(X, A, B);
                    let K = J91.NormalizedSchema.translateTraits(A.traits);
                    if (K.http) {
                        X.method = K.http[0];
                        let [C, H] = K.http[1].split("?");
                        if (X.path == "/") X.path = C;
                        else X.path += C;
                        let z = new URLSearchParams(H ?? "");
                        Object.assign(D, Object.fromEntries(z))
                    }
                }
                let V = {
                    ...B
                };
                for (let K of Object.keys(V)) {
                    let C = I.getMemberSchema(K);
                    if (C === void 0) continue;
                    let H = C.getMergedTraits(),
                        z = V[K];
                    if (H.httpPayload)
                        if (C.isStreaming())
                            if (C.isStructSchema()) throw new Error("serialization of event streams is not yet implemented");
                            else J = z;
                    else Z.write(C, z), J = Z.flush();
                    else if (H.httpLabel) {
                        Z.write(C, z);
                        let $ = Z.flush();
                        if (X.path.includes(`{${K}+}`)) X.path = X.path.replace(`{${K}+}`, $.split("/").map(V91).join("/"));
                        else if (X.path.includes(`{${K}}`)) X.path = X.path.replace(`{${K}}`, V91($));
                        delete V[K]
                    } else if (H.httpHeader) Z.write(C, z), G[H.httpHeader.toLowerCase()] = String(Z.flush()), delete V[K];
                    else if (typeof H.httpPrefixHeaders === "string") {
                        for (let [$, L] of Object.entries(z)) {
                            let N = H.httpPrefixHeaders + $;
                            Z.write([C.getValueSchema(), {
                                httpHeader: N
                            }], L), G[N.toLowerCase()] = Z.flush()
                        }
                        delete V[K]
                    } else if (H.httpQuery || H.httpQueryParams) this.serializeQuery(C, z, D), delete V[K];
                    else W = !0
                }
                if (W && B) Z.write(Y, V), J = Z.flush();
                return X.headers = G, X.query = D, X.body = J, X
            }
            serializeQuery(A, B, Q) {
                let Z = this.serializer,
                    D = A.getMergedTraits();
                if (D.httpQueryParams) {
                    for (let [G, F] of Object.entries(B))
                        if (!(G in Q)) this.serializeQuery(J91.NormalizedSchema.of([A.getValueSchema(), {
                            ...D,
                            httpQuery: G,
                            httpQueryParams: void 0
                        }]), F, Q);
                    return
                }
                if (A.isListSchema()) {
                    let G = !!A.getMergedTraits().sparse,
                        F = [];
                    for (let I of B) {
                        Z.write([A.getValueSchema(), D], I);
                        let Y = Z.flush();
                        if (G || Y !== void 0) F.push(Y)
                    }
                    Q[D.httpQuery] = F
                } else Z.write([A, D], B), Q[D.httpQuery] = Z.flush()
            }
            async deserializeResponse(A, B, Q) {
                let Z = this.deserializer,
                    D = J91.NormalizedSchema.of(A.output),
                    G = {};
                if (Q.statusCode >= 300) {
                    let Y = await mp(Q.body, B);
                    if (Y.byteLength > 0) Object.assign(G, await Z.read(J91.SCHEMA.DOCUMENT, Y));
                    throw await this.handleError(A, B, Q, G, this.deserializeMetadata(Q)), new Error("@smithy/core/protocols - HTTP Protocol error handler failed to throw.")
                }
                for (let Y in Q.headers) {
                    let W = Q.headers[Y];
                    delete Q.headers[Y], Q.headers[Y.toLowerCase()] = W
                }
                let F = await this.deserializeHttpMessage(D, B, Q, G);
                if (F.length) {
                    let Y = await mp(Q.body, B);
                    if (Y.byteLength > 0) {
                        let W = await Z.read(D, Y);
                        for (let J of F) G[J] = W[J]
                    }
                }
                return {
                    $metadata: this.deserializeMetadata(Q),
                    ...G
                }
            }
        },
        pn1 = bQ(),
        Qd9 = Ch(),
        Zd9 = class extends Z2A {
            async serializeRequest(A, B, Q) {
                let Z = this.serializer,
                    D = {},
                    G = {},
                    F = await Q.endpoint(),
                    Y = pn1.NormalizedSchema.of(A?.input).getSchema(),
                    W, J = new Qd9.HttpRequest({
                        protocol: "",
                        hostname: "",
                        port: void 0,
                        path: "/",
                        fragment: void 0,
                        query: D,
                        headers: G,
                        body: void 0
                    });
                if (F) this.updateServiceEndpoint(J, F), this.setHostPrefix(J, A, B);
                let X = {
                    ...B
                };
                if (B) Z.write(Y, X), W = Z.flush();
                return J.headers = G, J.query = D, J.body = W, J.method = "POST", J
            }
            async deserializeResponse(A, B, Q) {
                let Z = this.deserializer,
                    D = pn1.NormalizedSchema.of(A.output),
                    G = {};
                if (Q.statusCode >= 300) {
                    let Y = await mp(Q.body, B);
                    if (Y.byteLength > 0) Object.assign(G, await Z.read(pn1.SCHEMA.DOCUMENT, Y));
                    throw await this.handleError(A, B, Q, G, this.deserializeMetadata(Q)), new Error("@smithy/core/protocols - RPC Protocol error handler failed to throw.")
                }
                for (let Y in Q.headers) {
                    let W = Q.headers[Y];
                    delete Q.headers[Y], Q.headers[Y.toLowerCase()] = W
                }
                let F = await mp(Q.body, B);
                if (F.byteLength > 0) Object.assign(G, await Z.read(D, F));
                return {
                    $metadata: this.deserializeMetadata(Q),
                    ...G
                }
            }
        },
        Dd9 = Ch(),
        D2A = (A, B, Q, Z, D, G) => {
            if (B != null && B[Q] !== void 0) {
                let F = Z();
                if (F.length <= 0) throw new Error("Empty value provided for input HTTP label: " + Q + ".");
                A = A.replace(D, G ? F.split("/").map((I) => V91(I)).join("/") : V91(F))
            } else throw new Error("No value provided for input HTTP label: " + Q + ".");
            return A
        };

    function Gd9(A, B) {
        return new G2A(A, B)
    }
    var G2A = class {
            constructor(A, B) {
                this.input = A, this.context = B, this.query = {}, this.method = "", this.headers = {}, this.path = "", this.body = null, this.hostname = "", this.resolvePathStack = []
            }
            async build() {
                let {
                    hostname: A,
                    protocol: B = "https",
                    port: Q,
                    path: Z
                } = await this.context.endpoint();
                this.path = Z;
                for (let D of this.resolvePathStack) D(this.path);
                return new Dd9.HttpRequest({
                    protocol: B,
                    hostname: this.hostname || A,
                    port: Q,
                    method: this.method,
                    path: this.path,
                    query: this.query,
                    body: this.body,
                    headers: this.headers
                })
            }
            hn(A) {
                return this.hostname = A, this
            }
            bp(A) {
                return this.resolvePathStack.push((B) => {
                    this.path = `${B?.endsWith("/")?B.slice(0,-1):B||""}` + A
                }), this
            }
            p(A, B, Q, Z) {
                return this.resolvePathStack.push((D) => {
                    this.path = D2A(D, this.input, A, B, Q, Z)
                }), this
            }
            h(A) {
                return this.headers = A, this
            }
            q(A) {
                return this.query = A, this
            }
            b(A) {
                return this.body = A, this
            }
            m(A) {
                return this.method = A, this
            }
        },
        rK1 = bQ(),
        up = K6(),
        eAA = cn1(),
        Fd9 = nB(),
        X91 = bQ();

    function an1(A, B) {
        if (B.timestampFormat.useTrait) {
            if (A.isTimestampSchema() && (A.getSchema() === X91.SCHEMA.TIMESTAMP_DATE_TIME || A.getSchema() === X91.SCHEMA.TIMESTAMP_HTTP_DATE || A.getSchema() === X91.SCHEMA.TIMESTAMP_EPOCH_SECONDS)) return A.getSchema()
        }
        let {
            httpLabel: Q,
            httpPrefixHeaders: Z,
            httpHeader: D,
            httpQuery: G
        } = A.getMergedTraits();
        return (B.httpBindings ? typeof Z === "string" || Boolean(D) ? X91.SCHEMA.TIMESTAMP_HTTP_DATE : Boolean(G) || Boolean(Q) ? X91.SCHEMA.TIMESTAMP_DATE_TIME : void 0 : void 0) ?? B.timestampFormat.default
    }
    var F2A = class {
            constructor(A) {
                this.settings = A
            }
            setSerdeContext(A) {
                this.serdeContext = A
            }
            read(A, B) {
                let Q = rK1.NormalizedSchema.of(A);
                if (Q.isListSchema()) return up.splitHeader(B).map((Z) => this.read(Q.getValueSchema(), Z));
                if (Q.isBlobSchema()) return (this.serdeContext?.base64Decoder ?? eAA.fromBase64)(B);
                if (Q.isTimestampSchema()) switch (an1(Q, this.settings)) {
                    case rK1.SCHEMA.TIMESTAMP_DATE_TIME:
                        return up.parseRfc3339DateTimeWithOffset(B);
                    case rK1.SCHEMA.TIMESTAMP_HTTP_DATE:
                        return up.parseRfc7231DateTime(B);
                    case rK1.SCHEMA.TIMESTAMP_EPOCH_SECONDS:
                        return up.parseEpochTimestamp(B);
                    default:
                        return console.warn("Missing timestamp format, parsing value with Date constructor:", B), new Date(B)
                }
                if (Q.isStringSchema()) {
                    let Z = Q.getMergedTraits().mediaType,
                        D = B;
                    if (Z) {
                        if (Q.getMergedTraits().httpHeader) D = this.base64ToUtf8(D);
                        if (Z === "application/json" || Z.endsWith("+json")) D = up.LazyJsonString.from(D);
                        return D
                    }
                }
                switch (!0) {
                    case Q.isNumericSchema():
                        return Number(B);
                    case Q.isBigIntegerSchema():
                        return BigInt(B);
                    case Q.isBigDecimalSchema():
                        return new up.NumericValue(B, "bigDecimal");
                    case Q.isBooleanSchema():
                        return String(B).toLowerCase() === "true"
                }
                return B
            }
            base64ToUtf8(A) {
                return (this.serdeContext?.utf8Encoder ?? Fd9.toUtf8)((this.serdeContext?.base64Decoder ?? eAA.fromBase64)(A))
            }
        },
        Id9 = bQ(),
        A2A = nB(),
        Yd9 = class {
            constructor(A, B) {
                this.codecDeserializer = A, this.stringDeserializer = new F2A(B)
            }
            setSerdeContext(A) {
                this.stringDeserializer.setSerdeContext(A), this.codecDeserializer.setSerdeContext(A), this.serdeContext = A
            }
            read(A, B) {
                let Q = Id9.NormalizedSchema.of(A),
                    Z = Q.getMergedTraits(),
                    D = this.serdeContext?.utf8Encoder ?? A2A.toUtf8;
                if (Z.httpHeader || Z.httpResponseCode) return this.stringDeserializer.read(Q, D(B));
                if (Z.httpPayload) {
                    if (Q.isBlobSchema()) {
                        let G = this.serdeContext?.utf8Decoder ?? A2A.fromUtf8;
                        if (typeof B === "string") return G(B);
                        return B
                    } else if (Q.isStringSchema()) {
                        if ("byteLength" in B) return D(B);
                        return B
                    }
                }
                return this.codecDeserializer.read(Q, B)
            }
        },
        Wd9 = bQ(),
        oK1 = bQ(),
        in1 = K6(),
        B2A = cn1(),
        I2A = class {
            constructor(A) {
                this.settings = A, this.stringBuffer = "", this.serdeContext = void 0
            }
            setSerdeContext(A) {
                this.serdeContext = A
            }
            write(A, B) {
                let Q = oK1.NormalizedSchema.of(A);
                switch (typeof B) {
                    case "object":
                        if (B === null) {
                            this.stringBuffer = "null";
                            return
                        }
                        if (Q.isTimestampSchema()) {
                            if (!(B instanceof Date)) throw new Error(`@smithy/core/protocols - received non-Date value ${B} when schema expected Date in ${Q.getName(!0)}`);
                            switch (an1(Q, this.settings)) {
                                case oK1.SCHEMA.TIMESTAMP_DATE_TIME:
                                    this.stringBuffer = B.toISOString().replace(".000Z", "Z");
                                    break;
                                case oK1.SCHEMA.TIMESTAMP_HTTP_DATE:
                                    this.stringBuffer = in1.dateToUtcString(B);
                                    break;
                                case oK1.SCHEMA.TIMESTAMP_EPOCH_SECONDS:
                                    this.stringBuffer = String(B.getTime() / 1000);
                                    break;
                                default:
                                    console.warn("Missing timestamp format, using epoch seconds", B), this.stringBuffer = String(B.getTime() / 1000)
                            }
                            return
                        }
                        if (Q.isBlobSchema() && "byteLength" in B) {
                            this.stringBuffer = (this.serdeContext?.base64Encoder ?? B2A.toBase64)(B);
                            return
                        }
                        if (Q.isListSchema() && Array.isArray(B)) {
                            let G = "";
                            for (let F of B) {
                                this.write([Q.getValueSchema(), Q.getMergedTraits()], F);
                                let I = this.flush(),
                                    Y = Q.getValueSchema().isTimestampSchema() ? I : in1.quoteHeader(I);
                                if (G !== "") G += ", ";
                                G += Y
                            }
                            this.stringBuffer = G;
                            return
                        }
                        this.stringBuffer = JSON.stringify(B, null, 2);
                        break;
                    case "string":
                        let Z = Q.getMergedTraits().mediaType,
                            D = B;
                        if (Z) {
                            if (Z === "application/json" || Z.endsWith("+json")) D = in1.LazyJsonString.from(D);
                            if (Q.getMergedTraits().httpHeader) {
                                this.stringBuffer = (this.serdeContext?.base64Encoder ?? B2A.toBase64)(D.toString());
                                return
                            }
                        }
                        this.stringBuffer = B;
                        break;
                    default:
                        this.stringBuffer = String(B)
                }
            }
            flush() {
                let A = this.stringBuffer;
                return this.stringBuffer = "", A
            }
        },
        Jd9 = class {
            constructor(A, B, Q = new I2A(B)) {
                this.codecSerializer = A, this.stringSerializer = Q
            }
            setSerdeContext(A) {
                this.codecSerializer.setSerdeContext(A), this.stringSerializer.setSerdeContext(A)
            }
            write(A, B) {
                let Q = Wd9.NormalizedSchema.of(A),
                    Z = Q.getMergedTraits();
                if (Z.httpHeader || Z.httpLabel || Z.httpQuery) {
                    this.stringSerializer.write(Q, B), this.buffer = this.stringSerializer.flush();
                    return
                }
                return this.codecSerializer.write(Q, B)
            }
            flush() {
                if (this.buffer !== void 0) {
                    let A = this.buffer;
                    return this.buffer = void 0, A
                }
                return this.codecSerializer.flush()
            }
        }
});
var CB = E((Xe8, q2A) => {
    var {
        defineProperty: eK1,
        getOwnPropertyDescriptor: Xd9,
        getOwnPropertyNames: Vd9
    } = Object, Kd9 = Object.prototype.hasOwnProperty, GZ = (A, B) => eK1(A, "name", {
        value: B,
        configurable: !0
    }), Cd9 = (A, B) => {
        for (var Q in B) eK1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Hd9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Vd9(B))
                if (!Kd9.call(A, D) && D !== Q) eK1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Xd9(B, D)) || Z.enumerable
                })
        }
        return A
    }, zd9 = (A) => Hd9(eK1({}, "__esModule", {
        value: !0
    }), A), W2A = {};
    Cd9(W2A, {
        DefaultIdentityProviderConfig: () => Sd9,
        EXPIRATION_MS: () => w2A,
        HttpApiKeyAuthSigner: () => jd9,
        HttpBearerAuthSigner: () => yd9,
        NoAuthSigner: () => kd9,
        createIsIdentityExpiredFunction: () => U2A,
        createPaginator: () => z2A,
        doesIdentityRequireRefresh: () => $2A,
        getHttpAuthSchemeEndpointRuleSetPlugin: () => wd9,
        getHttpAuthSchemePlugin: () => qd9,
        getHttpSigningPlugin: () => Md9,
        getSmithyContext: () => Ed9,
        httpAuthSchemeEndpointRuleSetMiddlewareOptions: () => V2A,
        httpAuthSchemeMiddleware: () => sn1,
        httpAuthSchemeMiddlewareOptions: () => K2A,
        httpSigningMiddleware: () => C2A,
        httpSigningMiddlewareOptions: () => H2A,
        isIdentityExpired: () => _d9,
        memoizeIdentityProvider: () => xd9,
        normalizeProvider: () => Rd9,
        requestBuilder: () => Pd9.requestBuilder,
        setFeature: () => E2A
    });
    q2A.exports = zd9(W2A);
    var tK1 = Fn1(),
        Ed9 = GZ((A) => A[tK1.SMITHY_CONTEXT_KEY] || (A[tK1.SMITHY_CONTEXT_KEY] = {}), "getSmithyContext"),
        J2A = C5(),
        Ud9 = GZ((A, B) => {
            if (!B || B.length === 0) return A;
            let Q = [];
            for (let Z of B)
                for (let D of A)
                    if (D.schemeId.split("#")[1] === Z) Q.push(D);
            for (let Z of A)
                if (!Q.find(({
                        schemeId: D
                    }) => D === Z.schemeId)) Q.push(Z);
            return Q
        }, "resolveAuthOptions");

    function X2A(A) {
        let B = new Map;
        for (let Q of A) B.set(Q.schemeId, Q);
        return B
    }
    GZ(X2A, "convertHttpAuthSchemesToMap");
    var sn1 = GZ((A, B) => (Q, Z) => async (D) => {
            let G = A.httpAuthSchemeProvider(await B.httpAuthSchemeParametersProvider(A, Z, D.input)),
                F = A.authSchemePreference ? await A.authSchemePreference() : [],
                I = Ud9(G, F),
                Y = X2A(A.httpAuthSchemes),
                W = J2A.getSmithyContext(Z),
                J = [];
            for (let X of I) {
                let V = Y.get(X.schemeId);
                if (!V) {
                    J.push(`HttpAuthScheme \`${X.schemeId}\` was not enabled for this service.`);
                    continue
                }
                let K = V.identityProvider(await B.identityProviderConfigProvider(A));
                if (!K) {
                    J.push(`HttpAuthScheme \`${X.schemeId}\` did not have an IdentityProvider configured.`);
                    continue
                }
                let {
                    identityProperties: C = {},
                    signingProperties: H = {}
                } = X.propertiesExtractor?.(A, Z) || {};
                X.identityProperties = Object.assign(X.identityProperties || {}, C), X.signingProperties = Object.assign(X.signingProperties || {}, H), W.selectedHttpAuthScheme = {
                    httpAuthOption: X,
                    identity: await K(X.identityProperties),
                    signer: V.signer
                };
                break
            }
            if (!W.selectedHttpAuthScheme) throw new Error(J.join(`
`));
            return Q(D)
        }, "httpAuthSchemeMiddleware"),
        V2A = {
            step: "serialize",
            tags: ["HTTP_AUTH_SCHEME"],
            name: "httpAuthSchemeMiddleware",
            override: !0,
            relation: "before",
            toMiddleware: "endpointV2Middleware"
        },
        wd9 = GZ((A, {
            httpAuthSchemeParametersProvider: B,
            identityProviderConfigProvider: Q
        }) => ({
            applyToStack: (Z) => {
                Z.addRelativeTo(sn1(A, {
                    httpAuthSchemeParametersProvider: B,
                    identityProviderConfigProvider: Q
                }), V2A)
            }
        }), "getHttpAuthSchemeEndpointRuleSetPlugin"),
        $d9 = y3(),
        K2A = {
            step: "serialize",
            tags: ["HTTP_AUTH_SCHEME"],
            name: "httpAuthSchemeMiddleware",
            override: !0,
            relation: "before",
            toMiddleware: $d9.serializerMiddlewareOption.name
        },
        qd9 = GZ((A, {
            httpAuthSchemeParametersProvider: B,
            identityProviderConfigProvider: Q
        }) => ({
            applyToStack: (Z) => {
                Z.addRelativeTo(sn1(A, {
                    httpAuthSchemeParametersProvider: B,
                    identityProviderConfigProvider: Q
                }), K2A)
            }
        }), "getHttpAuthSchemePlugin"),
        rn1 = Ch(),
        Nd9 = GZ((A) => (B) => {
            throw B
        }, "defaultErrorHandler"),
        Ld9 = GZ((A, B) => {}, "defaultSuccessHandler"),
        C2A = GZ((A) => (B, Q) => async (Z) => {
            if (!rn1.HttpRequest.isInstance(Z.request)) return B(Z);
            let G = J2A.getSmithyContext(Q).selectedHttpAuthScheme;
            if (!G) throw new Error("No HttpAuthScheme was selected: unable to sign request");
            let {
                httpAuthOption: {
                    signingProperties: F = {}
                },
                identity: I,
                signer: Y
            } = G, W = await B({
                ...Z,
                request: await Y.sign(Z.request, I, F)
            }).catch((Y.errorHandler || Nd9)(F));
            return (Y.successHandler || Ld9)(W.response, F), W
        }, "httpSigningMiddleware"),
        H2A = {
            step: "finalizeRequest",
            tags: ["HTTP_SIGNING"],
            name: "httpSigningMiddleware",
            aliases: ["apiKeyMiddleware", "tokenMiddleware", "awsAuthMiddleware"],
            override: !0,
            relation: "after",
            toMiddleware: "retryMiddleware"
        },
        Md9 = GZ((A) => ({
            applyToStack: (B) => {
                B.addRelativeTo(C2A(A), H2A)
            }
        }), "getHttpSigningPlugin"),
        Rd9 = GZ((A) => {
            if (typeof A === "function") return A;
            let B = Promise.resolve(A);
            return () => B
        }, "normalizeProvider"),
        Od9 = GZ(async (A, B, Q, Z = (G) => G, ...D) => {
            let G = new A(Q);
            return G = Z(G) ?? G, await B.send(G, ...D)
        }, "makePagedClientRequest");

    function z2A(A, B, Q, Z, D) {
        return GZ(async function* G(F, I, ...Y) {
            let W = I,
                J = F.startingToken ?? W[Q],
                X = !0,
                V;
            while (X) {
                if (W[Q] = J, D) W[D] = W[D] ?? F.pageSize;
                if (F.client instanceof A) V = await Od9(B, F.client, I, F.withCommand, ...Y);
                else throw new Error(`Invalid client, expected instance of ${A.name}`);
                yield V;
                let K = J;
                J = Td9(V, Z), X = !!(J && (!F.stopOnSameToken || J !== K))
            }
            return
        }, "paginateOperation")
    }
    GZ(z2A, "createPaginator");
    var Td9 = GZ((A, B) => {
            let Q = A,
                Z = B.split(".");
            for (let D of Z) {
                if (!Q || typeof Q !== "object") return;
                Q = Q[D]
            }
            return Q
        }, "get"),
        Pd9 = T6();

    function E2A(A, B, Q) {
        if (!A.__smithy_context) A.__smithy_context = {
            features: {}
        };
        else if (!A.__smithy_context.features) A.__smithy_context.features = {};
        A.__smithy_context.features[B] = Q
    }
    GZ(E2A, "setFeature");
    var Sd9 = class {
            constructor(A) {
                this.authSchemes = new Map;
                for (let [B, Q] of Object.entries(A))
                    if (Q !== void 0) this.authSchemes.set(B, Q)
            }
            static {
                GZ(this, "DefaultIdentityProviderConfig")
            }
            getIdentityProvider(A) {
                return this.authSchemes.get(A)
            }
        },
        jd9 = class {
            static {
                GZ(this, "HttpApiKeyAuthSigner")
            }
            async sign(A, B, Q) {
                if (!Q) throw new Error("request could not be signed with `apiKey` since the `name` and `in` signer properties are missing");
                if (!Q.name) throw new Error("request could not be signed with `apiKey` since the `name` signer property is missing");
                if (!Q.in) throw new Error("request could not be signed with `apiKey` since the `in` signer property is missing");
                if (!B.apiKey) throw new Error("request could not be signed with `apiKey` since the `apiKey` is not defined");
                let Z = rn1.HttpRequest.clone(A);
                if (Q.in === tK1.HttpApiKeyAuthLocation.QUERY) Z.query[Q.name] = B.apiKey;
                else if (Q.in === tK1.HttpApiKeyAuthLocation.HEADER) Z.headers[Q.name] = Q.scheme ? `${Q.scheme} ${B.apiKey}` : B.apiKey;
                else throw new Error("request can only be signed with `apiKey` locations `query` or `header`, but found: `" + Q.in + "`");
                return Z
            }
        },
        yd9 = class {
            static {
                GZ(this, "HttpBearerAuthSigner")
            }
            async sign(A, B, Q) {
                let Z = rn1.HttpRequest.clone(A);
                if (!B.token) throw new Error("request could not be signed with `token` since the `token` is not defined");
                return Z.headers.Authorization = `Bearer ${B.token}`, Z
            }
        },
        kd9 = class {
            static {
                GZ(this, "NoAuthSigner")
            }
            async sign(A, B, Q) {
                return A
            }
        },
        U2A = GZ((A) => (B) => $2A(B) && B.expiration.getTime() - Date.now() < A, "createIsIdentityExpiredFunction"),
        w2A = 300000,
        _d9 = U2A(w2A),
        $2A = GZ((A) => A.expiration !== void 0, "doesIdentityRequireRefresh"),
        xd9 = GZ((A, B, Q) => {
            if (A === void 0) return;
            let Z = typeof A !== "function" ? async () => Promise.resolve(A): A, D, G, F, I = !1, Y = GZ(async (W) => {
                if (!G) G = Z(W);
                try {
                    D = await G, F = !0, I = !1
                } finally {
                    G = void 0
                }
                return D
            }, "coalesceProvider");
            if (B === void 0) return async (W) => {
                if (!F || W?.forceRefresh) D = await Y(W);
                return D
            };
            return async (W) => {
                if (!F || W?.forceRefresh) D = await Y(W);
                if (I) return D;
                if (!Q(D)) return I = !0, D;
                if (B(D)) return await Y(W), D;
                return D
            }
        }, "memoizeIdentityProvider")
});