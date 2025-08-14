var f12 = E((XH5, b12) => {
    b12.exports = JF4;
    var WF4 = Object.getPrototypeOf || function(A) {
        return A.__proto__
    };

    function JF4(A) {
        if (A === null || typeof A !== "object") return A;
        if (A instanceof Object) var B = {
            __proto__: WF4(A)
        };
        else var B = Object.create(null);
        return Object.getOwnPropertyNames(A).forEach(function(Q) {
            Object.defineProperty(B, Q, Object.getOwnPropertyDescriptor(A, Q))
        }), B
    }
});