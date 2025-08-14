var gvA = E((Pa) => {
    var $mQ = Pa && Pa.__extends || function() {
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
    Object.defineProperty(Pa, "__esModule", {
        value: !0
    });
    Pa.QueueAction = void 0;
    var qmQ = La(),
        NmQ = function(A) {
            $mQ(B, A);

            function B(Q, Z) {
                var D = A.call(this, Q, Z) || this;
                return D.scheduler = Q, D.work = Z, D
            }
            return B.prototype.schedule = function(Q, Z) {
                if (Z === void 0) Z = 0;
                if (Z > 0) return A.prototype.schedule.call(this, Q, Z);
                return this.delay = Z, this.state = Q, this.scheduler.flush(this), this
            }, B.prototype.execute = function(Q, Z) {
                return Z > 0 || this.closed ? A.prototype.execute.call(this, Q, Z) : this._execute(Q, Z)
            }, B.prototype.requestAsyncId = function(Q, Z, D) {
                if (D === void 0) D = 0;
                if (D != null && D > 0 || D == null && this.delay > 0) return A.prototype.requestAsyncId.call(this, Q, Z, D);
                return Q.flush(this), 0
            }, B
        }(qmQ.AsyncAction);
    Pa.QueueAction = NmQ
});