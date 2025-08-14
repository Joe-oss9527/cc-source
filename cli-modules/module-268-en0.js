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