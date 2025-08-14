var HvA = E((qa) => {
    var nuQ = qa && qa.__extends || function() {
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
    Object.defineProperty(qa, "__esModule", {
        value: !0
    });
    qa.Action = void 0;
    var auQ = YC(),
        suQ = function(A) {
            nuQ(B, A);

            function B(Q, Z) {
                return A.call(this) || this
            }
            return B.prototype.schedule = function(Q, Z) {
                if (Z === void 0) Z = 0;
                return this
            }, B
        }(auQ.Subscription);
    qa.Action = suQ
});