var Z$1 = E((JfA) => {
    Object.defineProperty(JfA, "__esModule", {
        value: !0
    });
    JfA.observeNotification = JfA.Notification = JfA.NotificationKind = void 0;
    var NcQ = bw(),
        LcQ = Q$1(),
        McQ = CB0(),
        RcQ = l5(),
        OcQ;
    (function(A) {
        A.NEXT = "N", A.ERROR = "E", A.COMPLETE = "C"
    })(OcQ = JfA.NotificationKind || (JfA.NotificationKind = {}));
    var TcQ = function() {
        function A(B, Q, Z) {
            this.kind = B, this.value = Q, this.error = Z, this.hasValue = B === "N"
        }
        return A.prototype.observe = function(B) {
            return WfA(this, B)
        }, A.prototype.do = function(B, Q, Z) {
            var D = this,
                G = D.kind,
                F = D.value,
                I = D.error;
            return G === "N" ? B === null || B === void 0 ? void 0 : B(F) : G === "E" ? Q === null || Q === void 0 ? void 0 : Q(I) : Z === null || Z === void 0 ? void 0 : Z()
        }, A.prototype.accept = function(B, Q, Z) {
            var D;
            return RcQ.isFunction((D = B) === null || D === void 0 ? void 0 : D.next) ? this.observe(B) : this.do(B, Q, Z)
        }, A.prototype.toObservable = function() {
            var B = this,
                Q = B.kind,
                Z = B.value,
                D = B.error,
                G = Q === "N" ? LcQ.of(Z) : Q === "E" ? McQ.throwError(function() {
                    return D
                }) : Q === "C" ? NcQ.EMPTY : 0;
            if (!G) throw new TypeError("Unexpected notification kind " + Q);
            return G
        }, A.createNext = function(B) {
            return new A("N", B)
        }, A.createError = function(B) {
            return new A("E", void 0, B)
        }, A.createComplete = function() {
            return A.completeNotification
        }, A.completeNotification = new A("C"), A
    }();
    JfA.Notification = TcQ;

    function WfA(A, B) {
        var Q, Z, D, G = A,
            F = G.kind,
            I = G.value,
            Y = G.error;
        if (typeof F !== "string") throw new TypeError('Invalid notification, missing "kind"');
        F === "N" ? (Q = B.next) === null || Q === void 0 || Q.call(B, I) : F === "E" ? (Z = B.error) === null || Z === void 0 || Z.call(B, Y) : (D = B.complete) === null || D === void 0 || D.call(B)
    }
    JfA.observeNotification = WfA
});