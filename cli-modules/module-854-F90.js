var F90 = E((XmA) => {
    Object.defineProperty(XmA, "__esModule", {
        value: !0
    });
    XmA.groupBy = void 0;
    var psQ = I3(),
        isQ = W4(),
        nsQ = SY(),
        asQ = FB(),
        JmA = U9();

    function ssQ(A, B, Q, Z) {
        return asQ.operate(function(D, G) {
            var F;
            if (!B || typeof B === "function") F = B;
            else Q = B.duration, F = B.element, Z = B.connector;
            var I = new Map,
                Y = function(C) {
                    I.forEach(C), C(G)
                },
                W = function(C) {
                    return Y(function(H) {
                        return H.error(C)
                    })
                },
                J = 0,
                X = !1,
                V = new JmA.OperatorSubscriber(G, function(C) {
                    try {
                        var H = A(C),
                            z = I.get(H);
                        if (!z) {
                            I.set(H, z = Z ? Z() : new nsQ.Subject);
                            var $ = K(H, z);
                            if (G.next($), Q) {
                                var L = JmA.createOperatorSubscriber(z, function() {
                                    z.complete(), L === null || L === void 0 || L.unsubscribe()
                                }, void 0, void 0, function() {
                                    return I.delete(H)
                                });
                                V.add(isQ.innerFrom(Q($)).subscribe(L))
                            }
                        }
                        z.next(F ? F(C) : C)
                    } catch (N) {
                        W(N)
                    }
                }, function() {
                    return Y(function(C) {
                        return C.complete()
                    })
                }, W, function() {
                    return I.clear()
                }, function() {
                    return X = !0, J === 0
                });
            D.subscribe(V);

            function K(C, H) {
                var z = new psQ.Observable(function($) {
                    J++;
                    var L = H.subscribe($);
                    return function() {
                        L.unsubscribe(), --J === 0 && X && V.unsubscribe()
                    }
                });
                return z.key = C, z
            }
        })
    }
    XmA.groupBy = ssQ
});