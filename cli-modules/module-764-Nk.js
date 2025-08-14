var Nk = E((zfA) => {
    Object.defineProperty(zfA, "__esModule", {
        value: !0
    });
    zfA.EmptyError = void 0;
    var ycQ = wk();
    zfA.EmptyError = ycQ.createErrorClass(function(A) {
        return function B() {
            A(this), this.name = "EmptyError", this.message = "no elements in sequence"
        }
    })
});