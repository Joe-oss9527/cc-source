var O91 = E((I8A) => {
    Object.defineProperty(I8A, "__esModule", {
        value: !0
    });
    I8A.default = void 0;
    I8A.unsafeStringify = F8A;
    var ro9 = oo9(R91());

    function oo9(A) {
        return A && A.__esModule ? A : {
            default: A
        }
    }
    var zY = [];
    for (let A = 0; A < 256; ++A) zY.push((A + 256).toString(16).slice(1));

    function F8A(A, B = 0) {
        return zY[A[B + 0]] + zY[A[B + 1]] + zY[A[B + 2]] + zY[A[B + 3]] + "-" + zY[A[B + 4]] + zY[A[B + 5]] + "-" + zY[A[B + 6]] + zY[A[B + 7]] + "-" + zY[A[B + 8]] + zY[A[B + 9]] + "-" + zY[A[B + 10]] + zY[A[B + 11]] + zY[A[B + 12]] + zY[A[B + 13]] + zY[A[B + 14]] + zY[A[B + 15]]
    }

    function to9(A, B = 0) {
        let Q = F8A(A, B);
        if (!ro9.default(Q)) throw TypeError("Stringified UUID is invalid");
        return Q
    }
    var eo9 = to9;
    I8A.default = eo9
});