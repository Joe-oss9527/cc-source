var F$1 = E((QhA) => {
    Object.defineProperty(QhA, "__esModule", {
        value: !0
    });
    QhA.mergeInternals = void 0;
    var ylQ = W4(),
        klQ = VT(),
        BhA = U9();

    function _lQ(A, B, Q, Z, D, G, F, I) {
        var Y = [],
            W = 0,
            J = 0,
            X = !1,
            V = function() {
                if (X && !Y.length && !W) B.complete()
            },
            K = function(H) {
                return W < Z ? C(H) : Y.push(H)
            },
            C = function(H) {
                G && B.next(H), W++;
                var z = !1;
                ylQ.innerFrom(Q(H, J++)).subscribe(BhA.createOperatorSubscriber(B, function($) {
                    if (D === null || D === void 0 || D($), G) K($);
                    else B.next($)
                }, function() {
                    z = !0
                }, void 0, function() {
                    if (z) try {
                        W--;
                        var $ = function() {
                            var L = Y.shift();
                            if (F) klQ.executeSchedule(B, F, function() {
                                return C(L)
                            });
                            else C(L)
                        };
                        while (Y.length && W < Z) $();
                        V()
                    } catch (L) {
                        B.error(L)
                    }
                }))
            };
        return A.subscribe(BhA.createOperatorSubscriber(B, K, function() {
                X = !0, V()
            })),
            function() {
                I === null || I === void 0 || I()
            }
    }
    QhA.mergeInternals = _lQ
});