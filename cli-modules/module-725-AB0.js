var AB0 = E((PvA) => {
    Object.defineProperty(PvA, "__esModule", {
        value: !0
    });
    PvA.Scheduler = void 0;
    var WmQ = rw1(),
        JmQ = function() {
            function A(B, Q) {
                if (Q === void 0) Q = A.now;
                this.schedulerActionCtor = B, this.now = Q
            }
            return A.prototype.schedule = function(B, Q, Z) {
                if (Q === void 0) Q = 0;
                return new this.schedulerActionCtor(this, B).schedule(Z, Q)
            }, A.now = WmQ.dateTimestampProvider.now, A
        }();
    PvA.Scheduler = JmQ
});