var kB0 = E((ua) => {
    var piQ = ua && ua.__values || function(A) {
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
    Object.defineProperty(ua, "__esModule", {
        value: !0
    });
    ua.bufferTime = void 0;
    var iiQ = YC(),
        niQ = FB(),
        aiQ = U9(),
        siQ = XT(),
        riQ = PV(),
        oiQ = SV(),
        OgA = VT();

    function tiQ(A) {
        var B, Q, Z = [];
        for (var D = 1; D < arguments.length; D++) Z[D - 1] = arguments[D];
        var G = (B = oiQ.popScheduler(Z)) !== null && B !== void 0 ? B : riQ.asyncScheduler,
            F = (Q = Z[0]) !== null && Q !== void 0 ? Q : null,
            I = Z[1] || 1 / 0;
        return niQ.operate(function(Y, W) {
            var J = [],
                X = !1,
                V = function(H) {
                    var {
                        buffer: z,
                        subs: $
                    } = H;
                    $.unsubscribe(), siQ.arrRemove(J, H), W.next(z), X && K()
                },
                K = function() {
                    if (J) {
                        var H = new iiQ.Subscription;
                        W.add(H);
                        var z = [],
                            $ = {
                                buffer: z,
                                subs: H
                            };
                        J.push($), OgA.executeSchedule(H, G, function() {
                            return V($)
                        }, A)
                    }
                };
            if (F !== null && F >= 0) OgA.executeSchedule(W, G, K, F, !0);
            else X = !0;
            K();
            var C = aiQ.createOperatorSubscriber(W, function(H) {
                var z, $, L = J.slice();
                try {
                    for (var N = piQ(L), R = N.next(); !R.done; R = N.next()) {
                        var O = R.value,
                            P = O.buffer;
                        P.push(H), I <= P.length && V(O)
                    }
                } catch (j) {
                    z = {
                        error: j
                    }
                } finally {
                    try {
                        if (R && !R.done && ($ = N.return)) $.call(N)
                    } finally {
                        if (z) throw z.error
                    }
                }
            }, function() {
                while (J === null || J === void 0 ? void 0 : J.length) W.next(J.shift().buffer);
                C === null || C === void 0 || C.unsubscribe(), W.complete(), W.unsubscribe()
            }, void 0, function() {
                return J = null
            });
            Y.subscribe(C)
        })
    }
    ua.bufferTime = tiQ
});