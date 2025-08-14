var t90 = E((CcA) => {
    Object.defineProperty(CcA, "__esModule", {
        value: !0
    });
    CcA.windowTime = void 0;
    var weQ = SY(),
        $eQ = PV(),
        qeQ = YC(),
        NeQ = FB(),
        LeQ = U9(),
        MeQ = XT(),
        ReQ = SV(),
        KcA = VT();

    function OeQ(A) {
        var B, Q, Z = [];
        for (var D = 1; D < arguments.length; D++) Z[D - 1] = arguments[D];
        var G = (B = ReQ.popScheduler(Z)) !== null && B !== void 0 ? B : $eQ.asyncScheduler,
            F = (Q = Z[0]) !== null && Q !== void 0 ? Q : null,
            I = Z[1] || 1 / 0;
        return NeQ.operate(function(Y, W) {
            var J = [],
                X = !1,
                V = function(z) {
                    var {
                        window: $,
                        subs: L
                    } = z;
                    $.complete(), L.unsubscribe(), MeQ.arrRemove(J, z), X && K()
                },
                K = function() {
                    if (J) {
                        var z = new qeQ.Subscription;
                        W.add(z);
                        var $ = new weQ.Subject,
                            L = {
                                window: $,
                                subs: z,
                                seen: 0
                            };
                        J.push(L), W.next($.asObservable()), KcA.executeSchedule(z, G, function() {
                            return V(L)
                        }, A)
                    }
                };
            if (F !== null && F >= 0) KcA.executeSchedule(W, G, K, F, !0);
            else X = !0;
            K();
            var C = function(z) {
                    return J.slice().forEach(z)
                },
                H = function(z) {
                    C(function($) {
                        var L = $.window;
                        return z(L)
                    }), z(W), W.unsubscribe()
                };
            return Y.subscribe(LeQ.createOperatorSubscriber(W, function(z) {
                    C(function($) {
                        $.window.next(z), I <= ++$.seen && V($)
                    })
                }, function() {
                    return H(function(z) {
                        return z.complete()
                    })
                }, function(z) {
                    return H(function($) {
                        return $.error(z)
                    })
                })),
                function() {
                    J = null
                }
        })
    }
    CcA.windowTime = OeQ
});