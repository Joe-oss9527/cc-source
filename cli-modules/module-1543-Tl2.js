var Tl2 = E((Rl2) => {
    Object.defineProperty(Rl2, "__esModule", {
        value: !0
    });
    Rl2.createLoggingPartialSuccessResponseHandler = void 0;
    var FI6 = JQ();

    function II6(A) {
        return Object.prototype.hasOwnProperty.call(A, "partialSuccess")
    }

    function YI6() {
        return {
            handleResponse(A) {
                if (A == null || !II6(A) || A.partialSuccess == null || Object.keys(A.partialSuccess).length === 0) return;
                FI6.diag.warn("Received Partial Success response:", JSON.stringify(A.partialSuccess))
            }
        }
    }
    Rl2.createLoggingPartialSuccessResponseHandler = YI6
});