var nvA = E((ya) => {
    var ymQ = ya && ya.__extends || function() {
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
    Object.defineProperty(ya, "__esModule", {
        value: !0
    });
    ya.AnimationFrameScheduler = void 0;
    var kmQ = Oa(),
        _mQ = function(A) {
            ymQ(B, A);

            function B() {
                return A !== null && A.apply(this, arguments) || this
            }
            return B.prototype.flush = function(Q) {
                this._active = !0;
                var Z;
                if (Q) Z = Q.id;
                else Z = this._scheduled, this._scheduled = void 0;
                var D = this.actions,
                    G;
                Q = Q || D.shift();
                do
                    if (G = Q.execute(Q.state, Q.delay)) break; while ((Q = D[0]) && Q.id === Z && D.shift());
                if (this._active = !1, G) {
                    while ((Q = D[0]) && Q.id === Z && D.shift()) Q.unsubscribe();
                    throw G
                }
            }, B
        }(kmQ.AsyncScheduler);
    ya.AnimationFrameScheduler = _mQ
});