var HB0 = E((MfA) => {
    Object.defineProperty(MfA, "__esModule", {
        value: !0
    });
    MfA.ArgumentOutOfRangeError = void 0;
    var fcQ = wk();
    MfA.ArgumentOutOfRangeError = fcQ.createErrorClass(function(A) {
        return function B() {
            A(this), this.name = "ArgumentOutOfRangeError", this.message = "argument out of range"
        }
    })
});