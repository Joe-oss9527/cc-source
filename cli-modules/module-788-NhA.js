var NhA = E((fa) => {
    var JpQ = fa && fa.__read || function(A, B) {
        var Q = typeof Symbol === "function" && A[Symbol.iterator];
        if (!Q) return A;
        var Z = Q.call(A),
            D, G = [],
            F;
        try {
            while ((B === void 0 || B-- > 0) && !(D = Z.next()).done) G.push(D.value)
        } catch (I) {
            F = {
                error: I
            }
        } finally {
            try {
                if (D && !D.done && (Q = Z.return)) Q.call(Z)
            } finally {
                if (F) throw F.error
            }
        }
        return G
    };
    Object.defineProperty(fa, "__esModule", {
        value: !0
    });
    fa.fromEvent = void 0;
    var XpQ = W4(),
        VpQ = I3(),
        KpQ = WL(),
        CpQ = A$1(),
        Eg = l5(),
        HpQ = Mk(),
        zpQ = ["addListener", "removeListener"],
        EpQ = ["addEventListener", "removeEventListener"],
        UpQ = ["on", "off"];

    function NB0(A, B, Q, Z) {
        if (Eg.isFunction(Q)) Z = Q, Q = void 0;
        if (Z) return NB0(A, B, Q).pipe(HpQ.mapOneOrManyArgs(Z));
        var D = JpQ(qpQ(A) ? EpQ.map(function(I) {
                return function(Y) {
                    return A[I](B, Y, Q)
                }
            }) : wpQ(A) ? zpQ.map(qhA(A, B)) : $pQ(A) ? UpQ.map(qhA(A, B)) : [], 2),
            G = D[0],
            F = D[1];
        if (!G) {
            if (CpQ.isArrayLike(A)) return KpQ.mergeMap(function(I) {
                return NB0(I, B, Q)
            })(XpQ.innerFrom(A))
        }
        if (!G) throw new TypeError("Invalid event target");
        return new VpQ.Observable(function(I) {
            var Y = function() {
                var W = [];
                for (var J = 0; J < arguments.length; J++) W[J] = arguments[J];
                return I.next(1 < W.length ? W : W[0])
            };
            return G(Y),
                function() {
                    return F(Y)
                }
        })
    }
    fa.fromEvent = NB0;

    function qhA(A, B) {
        return function(Q) {
            return function(Z) {
                return A[Q](B, Z)
            }
        }
    }

    function wpQ(A) {
        return Eg.isFunction(A.addListener) && Eg.isFunction(A.removeListener)
    }

    function $pQ(A) {
        return Eg.isFunction(A.on) && Eg.isFunction(A.off)
    }

    function qpQ(A) {
        return Eg.isFunction(A.addEventListener) && Eg.isFunction(A.removeEventListener)
    }
});