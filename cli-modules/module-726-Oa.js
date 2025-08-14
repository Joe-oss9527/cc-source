var Oa = E((Ra) => {
    var XmQ = Ra && Ra.__extends || function() {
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
    Object.defineProperty(Ra, "__esModule", {
        value: !0
    });
    Ra.AsyncScheduler = void 0;
    var jvA = AB0(),
        VmQ = function(A) {
            XmQ(B, A);

            function B(Q, Z) {
                if (Z === void 0) Z = jvA.Scheduler.now;
                var D = A.call(this, Q, Z) || this;
                return D.actions = [], D._active = !1, D
            }
            return B.prototype.flush = function(Q) {
                var Z = this.actions;
                if (this._active) {
                    Z.push(Q);
                    return
                }
                var D;
                this._active = !0;
                do
                    if (D = Q.execute(Q.state, Q.delay)) break; while (Q = Z.shift());
                if (this._active = !1, D) {
                    while (Q = Z.shift()) Q.unsubscribe();
                    throw D
                }
            }, B
        }(jvA.Scheduler);
    Ra.AsyncScheduler = VmQ
});