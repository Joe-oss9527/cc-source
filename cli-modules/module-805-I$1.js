var I$1 = E((Tk) => {
    var qiQ = Tk && Tk.__read || function(A, B) {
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
        NiQ = Tk && Tk.__spreadArray || function(A, B) {
            for (var Q = 0, Z = B.length, D = A.length; Q < Z; Q++, D++) A[D] = B[Q];
            return A
        };
    Object.defineProperty(Tk, "__esModule", {
        value: !0
    });
    Tk.zip = void 0;
    var LiQ = I3(),
        MiQ = W4(),
        RiQ = Ug(),
        OiQ = bw(),
        TiQ = U9(),
        PiQ = SV();

    function SiQ() {
        var A = [];
        for (var B = 0; B < arguments.length; B++) A[B] = arguments[B];
        var Q = PiQ.popResultSelector(A),
            Z = RiQ.argsOrArgArray(A);
        return Z.length ? new LiQ.Observable(function(D) {
            var G = Z.map(function() {
                    return []
                }),
                F = Z.map(function() {
                    return !1
                });
            D.add(function() {
                G = F = null
            });
            var I = function(W) {
                MiQ.innerFrom(Z[W]).subscribe(TiQ.createOperatorSubscriber(D, function(J) {
                    if (G[W].push(J), G.every(function(V) {
                            return V.length
                        })) {
                        var X = G.map(function(V) {
                            return V.shift()
                        });
                        if (D.next(Q ? Q.apply(void 0, NiQ([], qiQ(X))) : X), G.some(function(V, K) {
                                return !V.length && F[K]
                            })) D.complete()
                    }
                }, function() {
                    F[W] = !0, !G[W].length && D.complete()
                }))
            };
            for (var Y = 0; !D.closed && Y < Z.length; Y++) I(Y);
            return function() {
                G = F = null
            }
        }) : OiQ.EMPTY
    }
    Tk.zip = SiQ
});