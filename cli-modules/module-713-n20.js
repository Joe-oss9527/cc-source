var n20 = E((WvA) => {
    Object.defineProperty(WvA, "__esModule", {
        value: !0
    });
    WvA.ObjectUnsubscribedError = void 0;
    var _uQ = wk();
    WvA.ObjectUnsubscribedError = _uQ.createErrorClass(function(A) {
        return function B() {
            A(this), this.name = "ObjectUnsubscribedError", this.message = "object unsubscribed"
        }
    })
});