var y90 = E((CdA) => {
    Object.defineProperty(CdA, "__esModule", {
        value: !0
    });
    CdA.sequenceEqual = void 0;
    var doQ = FB(),
        coQ = U9(),
        loQ = W4();

    function poQ(A, B) {
        if (B === void 0) B = function(Q, Z) {
            return Q === Z
        };
        return doQ.operate(function(Q, Z) {
            var D = KdA(),
                G = KdA(),
                F = function(Y) {
                    Z.next(Y), Z.complete()
                },
                I = function(Y, W) {
                    var J = coQ.createOperatorSubscriber(Z, function(X) {
                        var {
                            buffer: V,
                            complete: K
                        } = W;
                        if (V.length === 0) K ? F(!1) : Y.buffer.push(X);
                        else !B(X, V.shift()) && F(!1)
                    }, function() {
                        Y.complete = !0;
                        var {
                            complete: X,
                            buffer: V
                        } = W;
                        X && F(V.length === 0), J === null || J === void 0 || J.unsubscribe()
                    });
                    return J
                };
            Q.subscribe(I(D, G)), loQ.innerFrom(A).subscribe(I(G, D))
        })
    }
    CdA.sequenceEqual = poQ;

    function KdA() {
        return {
            buffer: [],
            complete: !1
        }
    }
});