var YC = E((TV) => {
    var KxA = TV && TV.__values || function(A) {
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
        },
        CxA = TV && TV.__read || function(A, B) {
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
        HxA = TV && TV.__spreadArray || function(A, B) {
            for (var Q = 0, Z = B.length, D = A.length; Q < Z; Q++, D++) A[D] = B[Q];
            return A
        };
    Object.defineProperty(TV, "__esModule", {
        value: !0
    });
    TV.isSubscription = TV.EMPTY_SUBSCRIPTION = TV.Subscription = void 0;
    var o41 = l5(),
        v20 = x20(),
        zxA = XT(),
        b20 = function() {
            function A(B) {
                this.initialTeardown = B, this.closed = !1, this._parentage = null, this._finalizers = null
            }
            return A.prototype.unsubscribe = function() {
                var B, Q, Z, D, G;
                if (!this.closed) {
                    this.closed = !0;
                    var F = this._parentage;
                    if (F)
                        if (this._parentage = null, Array.isArray(F)) try {
                            for (var I = KxA(F), Y = I.next(); !Y.done; Y = I.next()) {
                                var W = Y.value;
                                W.remove(this)
                            }
                        } catch (H) {
                            B = {
                                error: H
                            }
                        } finally {
                            try {
                                if (Y && !Y.done && (Q = I.return)) Q.call(I)
                            } finally {
                                if (B) throw B.error
                            }
                        } else F.remove(this);
                    var J = this.initialTeardown;
                    if (o41.isFunction(J)) try {
                        J()
                    } catch (H) {
                        G = H instanceof v20.UnsubscriptionError ? H.errors : [H]
                    }
                    var X = this._finalizers;
                    if (X) {
                        this._finalizers = null;
                        try {
                            for (var V = KxA(X), K = V.next(); !K.done; K = V.next()) {
                                var C = K.value;
                                try {
                                    ExA(C)
                                } catch (H) {
                                    if (G = G !== null && G !== void 0 ? G : [], H instanceof v20.UnsubscriptionError) G = HxA(HxA([], CxA(G)), CxA(H.errors));
                                    else G.push(H)
                                }
                            }
                        } catch (H) {
                            Z = {
                                error: H
                            }
                        } finally {
                            try {
                                if (K && !K.done && (D = V.return)) D.call(V)
                            } finally {
                                if (Z) throw Z.error
                            }
                        }
                    }
                    if (G) throw new v20.UnsubscriptionError(G)
                }
            }, A.prototype.add = function(B) {
                var Q;
                if (B && B !== this)
                    if (this.closed) ExA(B);
                    else {
                        if (B instanceof A) {
                            if (B.closed || B._hasParent(this)) return;
                            B._addParent(this)
                        }(this._finalizers = (Q = this._finalizers) !== null && Q !== void 0 ? Q : []).push(B)
                    }
            }, A.prototype._hasParent = function(B) {
                var Q = this._parentage;
                return Q === B || Array.isArray(Q) && Q.includes(B)
            }, A.prototype._addParent = function(B) {
                var Q = this._parentage;
                this._parentage = Array.isArray(Q) ? (Q.push(B), Q) : Q ? [Q, B] : B
            }, A.prototype._removeParent = function(B) {
                var Q = this._parentage;
                if (Q === B) this._parentage = null;
                else if (Array.isArray(Q)) zxA.arrRemove(Q, B)
            }, A.prototype.remove = function(B) {
                var Q = this._finalizers;
                if (Q && zxA.arrRemove(Q, B), B instanceof A) B._removeParent(this)
            }, A.EMPTY = function() {
                var B = new A;
                return B.closed = !0, B
            }(), A
        }();
    TV.Subscription = b20;
    TV.EMPTY_SUBSCRIPTION = b20.EMPTY;

    function vgQ(A) {
        return A instanceof b20 || A && "closed" in A && o41.isFunction(A.remove) && o41.isFunction(A.add) && o41.isFunction(A.unsubscribe)
    }
    TV.isSubscription = vgQ;

    function ExA(A) {
        if (o41.isFunction(A)) A();
        else A.unsubscribe()
    }
});