var La = E((Na) => {
    var ruQ = Na && Na.__extends || function() {
        var A = function(B, Q) {
            return A = Object.setPrototypeOf || {
                __proto__: []
            }
            instanceof Array && function(Z, D) {
                Z.__proto__ = D
            } || function(Z, D) {
                for (var G in D)
                    if (Object.prototype.hasOwnProperty.call(D, G)) Z[G] = D[G]
            }, A(B, Q)
        };
        return function(B, Q) {
            if (typeof Q !== "function" && Q !== null) throw new TypeError("Class extends value " + String(Q) + " is not a constructor or null");
            A(B, Q);

            function Z() {
                this.constructor = B
            }
            B.prototype = Q === null ? Object.create(Q) : (Z.prototype = Q.prototype, new Z)
        }
    }();
    Object.defineProperty(Na, "__esModule", {
        value: !0
    });
    Na.AsyncAction = void 0;
    var ouQ = HvA(),
        wvA = UvA(),
        tuQ = XT(),
        euQ = function(A) {
            ruQ(B, A);

            function B(Q, Z) {
                var D = A.call(this, Q, Z) || this;
                return D.scheduler = Q, D.work = Z, D.pending = !1, D
            }
            return B.prototype.schedule = function(Q, Z) {
                var D;
                if (Z === void 0) Z = 0;
                if (this.closed) return this;
                this.state = Q;
                var G = this.id,
                    F = this.scheduler;
                if (G != null) this.id = this.recycleAsyncId(F, G, Z);
                return this.pending = !0, this.delay = Z, this.id = (D = this.id) !== null && D !== void 0 ? D : this.requestAsyncId(F, this.id, Z), this
            }, B.prototype.requestAsyncId = function(Q, Z, D) {
                if (D === void 0) D = 0;
                return wvA.intervalProvider.setInterval(Q.flush.bind(Q, this), D)
            }, B.prototype.recycleAsyncId = function(Q, Z, D) {
                if (D === void 0) D = 0;
                if (D != null && this.delay === D && this.pending === !1) return Z;
                if (Z != null) wvA.intervalProvider.clearInterval(Z);
                return
            }, B.prototype.execute = function(Q, Z) {
                if (this.closed) return new Error("executing a cancelled action");
                this.pending = !1;
                var D = this._execute(Q, Z);
                if (D) return D;
                else if (this.pending === !1 && this.id != null) this.id = this.recycleAsyncId(this.scheduler, this.id, null)
            }, B.prototype._execute = function(Q, Z) {
                var D = !1,
                    G;
                try {
                    this.work(Q)
                } catch (F) {
                    D = !0, G = F ? F : new Error("Scheduled action threw falsy error")
                }
                if (D) return this.unsubscribe(), G
            }, B.prototype.unsubscribe = function() {
                if (!this.closed) {
                    var Q = this,
                        Z = Q.id,
                        D = Q.scheduler,
                        G = D.actions;
                    if (this.work = this.state = this.scheduler = null, this.pending = !1, tuQ.arrRemove(G, this), Z != null) this.id = this.recycleAsyncId(D, Z, null);
                    this.delay = null, A.prototype.unsubscribe.call(this)
                }
            }, B
        }(ouQ.Action);
    Na.AsyncAction = euQ
});