var wk = E((IxA) => {
    Object.defineProperty(IxA, "__esModule", {
        value: !0
    });
    IxA.createErrorClass = void 0;

    function kgQ(A) {
        var B = function(Z) {
                Error.call(Z), Z.stack = new Error().stack
            },
            Q = A(B);
        return Q.prototype = Object.create(Error.prototype), Q.prototype.constructor = Q, Q
    }
    IxA.createErrorClass = kgQ
});