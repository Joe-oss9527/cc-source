var PhA = E((ha) => {
    var RpQ = ha && ha.__generator || function(A, B) {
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
    };
    Object.defineProperty(ha, "__esModule", {
        value: !0
    });
    ha.generate = void 0;
    var ThA = PY(),
        OpQ = B61(),
        TpQ = G61(),
        PpQ = XB0();

    function SpQ(A, B, Q, Z, D) {
        var G, F, I, Y;
        if (arguments.length === 1) G = A, Y = G.initialState, B = G.condition, Q = G.iterate, F = G.resultSelector, I = F === void 0 ? ThA.identity : F, D = G.scheduler;
        else if (Y = A, !Z || OpQ.isScheduler(Z)) I = ThA.identity, D = Z;
        else I = Z;

        function W() {
            var J;
            return RpQ(this, function(X) {
                switch (X.label) {
                    case 0:
                        J = Y, X.label = 1;
                    case 1:
                        if (!(!B || B(J))) return [3, 4];
                        return [4, I(J)];
                    case 2:
                        X.sent(), X.label = 3;
                    case 3:
                        return J = Q(J), [3, 1];
                    case 4:
                        return [2]
                }
            })
        }
        return TpQ.defer(D ? function() {
            return PpQ.scheduleIterable(W(), D)
        } : W)
    }
    ha.generate = SpQ
});