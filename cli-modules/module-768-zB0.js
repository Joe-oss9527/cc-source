var zB0 = E((OfA) => {
    Object.defineProperty(OfA, "__esModule", {
        value: !0
    });
    OfA.NotFoundError = void 0;
    var hcQ = wk();
    OfA.NotFoundError = hcQ.createErrorClass(function(A) {
        return function B(Q) {
            A(this), this.name = "NotFoundError", this.message = Q
        }
    })
});