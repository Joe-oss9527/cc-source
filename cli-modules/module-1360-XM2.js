var XM2 = E((AT5, OO1) => {
    var Us4 = WM2(),
        RO1 = new WeakMap,
        JM2 = (A, B = {}) => {
            if (typeof A !== "function") throw new TypeError("Expected a function");
            let Q, Z = 0,
                D = A.displayName || A.name || "<anonymous>",
                G = function(...F) {
                    if (RO1.set(G, ++Z), Z === 1) Q = A.apply(this, F), A = null;
                    else if (B.throw === !0) throw new Error(`Function \`${D}\` can only be called once`);
                    return Q
                };
            return Us4(G, A), RO1.set(G, Z), G
        };
    OO1.exports = JM2;
    OO1.exports.default = JM2;
    OO1.exports.callCount = (A) => {
        if (!RO1.has(A)) throw new Error(`The given function \`${A.name}\` is not wrapped by the \`onetime\` package`);
        return RO1.get(A)
    }
});