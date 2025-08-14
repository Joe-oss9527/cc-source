var D61 = E((XhA) => {
    Object.defineProperty(XhA, "__esModule", {
        value: !0
    });
    XhA.concat = void 0;
    var llQ = Z61(),
        plQ = SV(),
        ilQ = KT();

    function nlQ() {
        var A = [];
        for (var B = 0; B < arguments.length; B++) A[B] = arguments[B];
        return llQ.concatAll()(ilQ.from(A, plQ.popScheduler(A)))
    }
    XhA.concat = nlQ
});