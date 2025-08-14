var L$1 = E((odA) => {
    Object.defineProperty(odA, "__esModule", {
        value: !0
    });
    odA.throttle = void 0;
    var itQ = FB(),
        rdA = U9(),
        ntQ = W4();

    function atQ(A, B) {
        return itQ.operate(function(Q, Z) {
            var D = B !== null && B !== void 0 ? B : {},
                G = D.leading,
                F = G === void 0 ? !0 : G,
                I = D.trailing,
                Y = I === void 0 ? !1 : I,
                W = !1,
                J = null,
                X = null,
                V = !1,
                K = function() {
                    if (X === null || X === void 0 || X.unsubscribe(), X = null, Y) z(), V && Z.complete()
                },
                C = function() {
                    X = null, V && Z.complete()
                },
                H = function($) {
                    return X = ntQ.innerFrom(A($)).subscribe(rdA.createOperatorSubscriber(Z, K, C))
                },
                z = function() {
                    if (W) {
                        W = !1;
                        var $ = J;
                        J = null, Z.next($), !V && H($)
                    }
                };
            Q.subscribe(rdA.createOperatorSubscriber(Z, function($) {
                W = !0, J = $, !(X && !X.closed) && (F ? z() : H($))
            }, function() {
                V = !0, !(Y && W && X && !X.closed) && Z.complete()
            }))
        })
    }
    odA.throttle = atQ
});