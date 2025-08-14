var uvA = E((Sa) => {
    var LmQ = Sa && Sa.__extends || function() {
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
    Object.defineProperty(Sa, "__esModule", {
        value: !0
    });
    Sa.QueueScheduler = void 0;
    var MmQ = Oa(),
        RmQ = function(A) {
            LmQ(B, A);

            function B() {
                return A !== null && A.apply(this, arguments) || this
            }
            return B
        }(MmQ.AsyncScheduler);
    Sa.QueueScheduler = RmQ
});