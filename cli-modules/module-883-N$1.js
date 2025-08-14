var N$1 = E((bk) => {
    var ioQ = bk && bk.__read || function(A, B) {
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
        },
        noQ = bk && bk.__spreadArray || function(A, B) {
            for (var Q = 0, Z = B.length, D = A.length; Q < Z; Q++, D++) A[D] = B[Q];
            return A
        };
    Object.defineProperty(bk, "__esModule", {
        value: !0
    });
    bk.share = void 0;
    var zdA = W4(),
        aoQ = SY(),
        EdA = za(),
        soQ = FB();

    function roQ(A) {
        if (A === void 0) A = {};
        var B = A.connector,
            Q = B === void 0 ? function() {
                return new aoQ.Subject
            } : B,
            Z = A.resetOnError,
            D = Z === void 0 ? !0 : Z,
            G = A.resetOnComplete,
            F = G === void 0 ? !0 : G,
            I = A.resetOnRefCountZero,
            Y = I === void 0 ? !0 : I;
        return function(W) {
            var J, X, V, K = 0,
                C = !1,
                H = !1,
                z = function() {
                    X === null || X === void 0 || X.unsubscribe(), X = void 0
                },
                $ = function() {
                    z(), J = V = void 0, C = H = !1
                },
                L = function() {
                    var N = J;
                    $(), N === null || N === void 0 || N.unsubscribe()
                };
            return soQ.operate(function(N, R) {
                if (K++, !H && !C) z();
                var O = V = V !== null && V !== void 0 ? V : Q();
                if (R.add(function() {
                        if (K--, K === 0 && !H && !C) X = k90(L, Y)
                    }), O.subscribe(R), !J && K > 0) J = new EdA.SafeSubscriber({
                    next: function(P) {
                        return O.next(P)
                    },
                    error: function(P) {
                        H = !0, z(), X = k90($, D, P), O.error(P)
                    },
                    complete: function() {
                        C = !0, z(), X = k90($, F), O.complete()
                    }
                }), zdA.innerFrom(N).subscribe(J)
            })(W)
        }
    }
    bk.share = roQ;

    function k90(A, B) {
        var Q = [];
        for (var Z = 2; Z < arguments.length; Z++) Q[Z - 2] = arguments[Z];
        if (B === !0) {
            A();
            return
        }
        if (B === !1) return;
        var D = new EdA.SafeSubscriber({
            next: function() {
                D.unsubscribe(), A()
            }
        });
        return zdA.innerFrom(B.apply(void 0, noQ([], ioQ(Q)))).subscribe(D)
    }
});