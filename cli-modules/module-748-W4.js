var W4 = E((KZ) => {
    var CdQ = KZ && KZ.__awaiter || function(A, B, Q, Z) {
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
        },
        HdQ = KZ && KZ.__generator || function(A, B) {
            var Q = {
                    label: 0,
                    sent: function() {
                        if (G[0] & 1) throw G[1];
                        return G[1]
                    },
                    trys: [],
                    ops: []
                },
                Z, D, G, F;
            return F = {
                next: I(0),
                throw: I(1),
                return: I(2)
            }, typeof Symbol === "function" && (F[Symbol.iterator] = function() {
                return this
            }), F;

            function I(W) {
                return function(J) {
                    return Y([W, J])
                }
            }

            function Y(W) {
                if (Z) throw new TypeError("Generator is already executing.");
                while (Q) try {
                    if (Z = 1, D && (G = W[0] & 2 ? D.return : W[0] ? D.throw || ((G = D.return) && G.call(D), 0) : D.next) && !(G = G.call(D, W[1])).done) return G;
                    if (D = 0, G) W = [W[0] & 2, G.value];
                    switch (W[0]) {
                        case 0:
                        case 1:
                            G = W;
                            break;
                        case 4:
                            return Q.label++, {
                                value: W[1],
                                done: !1
                            };
                        case 5:
                            Q.label++, D = W[1], W = [0];
                            continue;
                        case 7:
                            W = Q.ops.pop(), Q.trys.pop();
                            continue;
                        default:
                            if ((G = Q.trys, !(G = G.length > 0 && G[G.length - 1])) && (W[0] === 6 || W[0] === 2)) {
                                Q = 0;
                                continue
                            }
                            if (W[0] === 3 && (!G || W[1] > G[0] && W[1] < G[3])) {
                                Q.label = W[1];
                                break
                            }
                            if (W[0] === 6 && Q.label < G[1]) {
                                Q.label = G[1], G = W;
                                break
                            }
                            if (G && Q.label < G[2]) {
                                Q.label = G[2], Q.ops.push(W);
                                break
                            }
                            if (G[2]) Q.ops.pop();
                            Q.trys.pop();
                            continue
                    }
                    W = B.call(A, Q)
                } catch (J) {
                    W = [6, J], D = 0
                } finally {
                    Z = G = 0
                }
                if (W[0] & 5) throw W[1];
                return {
                    value: W[0] ? W[1] : void 0,
                    done: !0
                }
            }
        },
        zdQ = KZ && KZ.__asyncValues || function(A) {
            if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
            var B = A[Symbol.asyncIterator],
                Q;
            return B ? B.call(A) : (A = typeof YB0 === "function" ? YB0(A) : A[Symbol.iterator](), Q = {}, Z("next"), Z("throw"), Z("return"), Q[Symbol.asyncIterator] = function() {
                return this
            }, Q);

            function Z(G) {
                Q[G] = A[G] && function(F) {
                    return new Promise(function(I, Y) {
                        F = A[G](F), D(I, Y, F.done, F.value)
                    })
                }
            }

            function D(G, F, I, Y) {
                Promise.resolve(Y).then(function(W) {
                    G({
                        value: W,
                        done: I
                    })
                }, F)
            }
        },
        YB0 = KZ && KZ.__values || function(A) {
            var B = typeof Symbol === "function" && Symbol.iterator,
                Q = B && A[B],
                Z = 0;
            if (Q) return Q.call(A);
            if (A && typeof A.length === "number") return {
                next: function() {
                    if (A && Z >= A.length) A = void 0;
                    return {
                        value: A && A[Z++],
                        done: !A
                    }
                }
            };
            throw new TypeError(B ? "Object is not iterable." : "Symbol.iterator is not defined.")
        };
    Object.defineProperty(KZ, "__esModule", {
        value: !0
    });
    KZ.fromReadableStreamLike = KZ.fromAsyncIterable = KZ.fromIterable = KZ.fromPromise = KZ.fromArrayLike = KZ.fromInteropObservable = KZ.innerFrom = void 0;
    var EdQ = A$1(),
        UdQ = QB0(),
        _a = I3(),
        wdQ = ZB0(),
        $dQ = DB0(),
        qdQ = GB0(),
        NdQ = IB0(),
        MbA = B$1(),
        LdQ = l5(),
        MdQ = h20(),
        RdQ = t41();

    function OdQ(A) {
        if (A instanceof _a.Observable) return A;
        if (A != null) {
            if (wdQ.isInteropObservable(A)) return RbA(A);
            if (EdQ.isArrayLike(A)) return ObA(A);
            if (UdQ.isPromise(A)) return TbA(A);
            if ($dQ.isAsyncIterable(A)) return WB0(A);
            if (NdQ.isIterable(A)) return PbA(A);
            if (MbA.isReadableStreamLike(A)) return SbA(A)
        }
        throw qdQ.createInvalidObservableTypeError(A)
    }
    KZ.innerFrom = OdQ;

    function RbA(A) {
        return new _a.Observable(function(B) {
            var Q = A[RdQ.observable]();
            if (LdQ.isFunction(Q.subscribe)) return Q.subscribe(B);
            throw new TypeError("Provided object does not correctly implement Symbol.observable")
        })
    }
    KZ.fromInteropObservable = RbA;

    function ObA(A) {
        return new _a.Observable(function(B) {
            for (var Q = 0; Q < A.length && !B.closed; Q++) B.next(A[Q]);
            B.complete()
        })
    }
    KZ.fromArrayLike = ObA;

    function TbA(A) {
        return new _a.Observable(function(B) {
            A.then(function(Q) {
                if (!B.closed) B.next(Q), B.complete()
            }, function(Q) {
                return B.error(Q)
            }).then(null, MdQ.reportUnhandledError)
        })
    }
    KZ.fromPromise = TbA;

    function PbA(A) {
        return new _a.Observable(function(B) {
            var Q, Z;
            try {
                for (var D = YB0(A), G = D.next(); !G.done; G = D.next()) {
                    var F = G.value;
                    if (B.next(F), B.closed) return
                }
            } catch (I) {
                Q = {
                    error: I
                }
            } finally {
                try {
                    if (G && !G.done && (Z = D.return)) Z.call(D)
                } finally {
                    if (Q) throw Q.error
                }
            }
            B.complete()
        })
    }
    KZ.fromIterable = PbA;

    function WB0(A) {
        return new _a.Observable(function(B) {
            TdQ(A, B).catch(function(Q) {
                return B.error(Q)
            })
        })
    }
    KZ.fromAsyncIterable = WB0;

    function SbA(A) {
        return WB0(MbA.readableStreamLikeToAsyncGenerator(A))
    }
    KZ.fromReadableStreamLike = SbA;

    function TdQ(A, B) {
        var Q, Z, D, G;
        return CdQ(this, void 0, void 0, function() {
            var F, I;
            return HdQ(this, function(Y) {
                switch (Y.label) {
                    case 0:
                        Y.trys.push([0, 5, 6, 11]), Q = zdQ(A), Y.label = 1;
                    case 1:
                        return [4, Q.next()];
                    case 2:
                        if (Z = Y.sent(), !!Z.done) return [3, 4];
                        if (F = Z.value, B.next(F), B.closed) return [2];
                        Y.label = 3;
                    case 3:
                        return [3, 1];
                    case 4:
                        return [3, 11];
                    case 5:
                        return I = Y.sent(), D = {
                            error: I
                        }, [3, 11];
                    case 6:
                        if (Y.trys.push([6, , 9, 10]), !(Z && !Z.done && (G = Q.return))) return [3, 8];
                        return [4, G.call(Q)];
                    case 7:
                        Y.sent(), Y.label = 8;
                    case 8:
                        return [3, 10];
                    case 9:
                        if (D) throw D.error;
                        return [7];
                    case 10:
                        return [7];
                    case 11:
                        return B.complete(), [2]
                }
            })
        })
    }
});