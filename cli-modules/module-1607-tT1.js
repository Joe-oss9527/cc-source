var tT1 = E((an2) => {
    Object.defineProperty(an2, "__esModule", {
        value: !0
    });
    an2.getErrorMessage = vJ6;
    an2.getErrorCode = bJ6;

    function vJ6(A) {
        if (A instanceof Error) return A.message;
        else return String(A)
    }

    function bJ6(A) {
        if (typeof A === "object" && A !== null && "code" in A && typeof A.code === "number") return A.code;
        else return null
    }
});