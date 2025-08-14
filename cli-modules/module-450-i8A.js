var i8A = E((l8A) => {
    Object.defineProperty(l8A, "__esModule", {
        value: !0
    });
    l8A.default = void 0;
    var mt9 = dt9(R91());

    function dt9(A) {
        return A && A.__esModule ? A : {
            default: A
        }
    }

    function ct9(A) {
        if (!mt9.default(A)) throw TypeError("Invalid UUID");
        return parseInt(A.slice(14, 15), 16)
    }
    var lt9 = ct9;
    l8A.default = lt9
});