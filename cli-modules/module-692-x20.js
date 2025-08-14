var x20 = E((WxA) => {
    Object.defineProperty(WxA, "__esModule", {
        value: !0
    });
    WxA.UnsubscriptionError = void 0;
    var _gQ = wk();
    WxA.UnsubscriptionError = _gQ.createErrorClass(function(A) {
        return function B(Q) {
            A(this), this.message = Q ? Q.length + ` errors occurred during unsubscription:
` + Q.map(function(Z, D) {
                return D + 1 + ") " + Z.toString()
            }).join(`
  `) : "", this.name = "UnsubscriptionError", this.errors = Q
        }
    })
});