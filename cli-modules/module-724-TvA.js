var TvA = E((Ma) => {
    var FmQ = Ma && Ma.__extends || function() {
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
    Object.defineProperty(Ma, "__esModule", {
        value: !0
    });
    Ma.AsapAction = void 0;
    var ImQ = La(),
        OvA = RvA(),
        YmQ = function(A) {
            FmQ(B, A);

            function B(Q, Z) {
                var D = A.call(this, Q, Z) || this;
                return D.scheduler = Q, D.work = Z, D
            }
            return B.prototype.requestAsyncId = function(Q, Z, D) {
                if (D === void 0) D = 0;
                if (D !== null && D > 0) return A.prototype.requestAsyncId.call(this, Q, Z, D);
                return Q.actions.push(this), Q._scheduled || (Q._scheduled = OvA.immediateProvider.setImmediate(Q.flush.bind(Q, void 0)))
            }, B.prototype.recycleAsyncId = function(Q, Z, D) {
                var G;
                if (D === void 0) D = 0;
                if (D != null ? D > 0 : this.delay > 0) return A.prototype.recycleAsyncId.call(this, Q, Z, D);
                var F = Q.actions;
                if (Z != null && ((G = F[F.length - 1]) === null || G === void 0 ? void 0 : G.id) !== Z) {
                    if (OvA.immediateProvider.clearImmediate(Z), Q._scheduled === Z) Q._scheduled = void 0
                }
                return
            }, B
        }(ImQ.AsyncAction);
    Ma.AsapAction = YmQ
});