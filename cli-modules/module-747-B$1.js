var B$1 = E((yz) => {
    var WdQ = yz && yz.__generator || function(A, B) {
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
        ka = yz && yz.__await || function(A) {
            return this instanceof ka ? (this.v = A, this) : new ka(A)
        },
        JdQ = yz && yz.__asyncGenerator || function(A, B, Q) {
            if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
            var Z = Q.apply(A, B || []),
                D, G = [];
            return D = {}, F("next"), F("throw"), F("return"), D[Symbol.asyncIterator] = function() {
                return this
            }, D;

            function F(V) {
                if (Z[V]) D[V] = function(K) {
                    return new Promise(function(C, H) {
                        G.push([V, K, C, H]) > 1 || I(V, K)
                    })
                }
            }

            function I(V, K) {
                try {
                    Y(Z[V](K))
                } catch (C) {
                    X(G[0][3], C)
                }
            }

            function Y(V) {
                V.value instanceof ka ? Promise.resolve(V.value.v).then(W, J) : X(G[0][2], V)
            }

            function W(V) {
                I("next", V)
            }

            function J(V) {
                I("throw", V)
            }

            function X(V, K) {
                if (V(K), G.shift(), G.length) I(G[0][0], G[0][1])
            }
        };
    Object.defineProperty(yz, "__esModule", {
        value: !0
    });
    yz.isReadableStreamLike = yz.readableStreamLikeToAsyncGenerator = void 0;
    var XdQ = l5();

    function VdQ(A) {
        return JdQ(this, arguments, function B() {
            var Q, Z, D, G;
            return WdQ(this, function(F) {
                switch (F.label) {
                    case 0:
                        Q = A.getReader(), F.label = 1;
                    case 1:
                        F.trys.push([1, , 9, 10]), F.label = 2;
                    case 2:
                        return [4, ka(Q.read())];
                    case 3:
                        if (Z = F.sent(), D = Z.value, G = Z.done, !G) return [3, 5];
                        return [4, ka(void 0)];
                    case 4:
                        return [2, F.sent()];
                    case 5:
                        return [4, ka(D)];
                    case 6:
                        return [4, F.sent()];
                    case 7:
                        return F.sent(), [3, 2];
                    case 8:
                        return [3, 10];
                    case 9:
                        return Q.releaseLock(), [7];
                    case 10:
                        return [2]
                }
            })
        })
    }
    yz.readableStreamLikeToAsyncGenerator = VdQ;

    function KdQ(A) {
        return XdQ.isFunction(A === null || A === void 0 ? void 0 : A.getReader)
    }
    yz.isReadableStreamLike = KdQ
});