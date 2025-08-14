var bl0 = E((vl0) => {
    Object.defineProperty(vl0, "__esModule", {
        value: !0
    });
    var gq9 = jQ(),
        xl0 = "Transaction",
        uq9 = () => {
            return {
                name: xl0,
                setupOnce() {},
                processEvent(A) {
                    let B = dq9(A);
                    for (let Q = B.length - 1; Q >= 0; Q--) {
                        let Z = B[Q];
                        if (Z.in_app === !0) {
                            A.transaction = cq9(Z);
                            break
                        }
                    }
                    return A
                }
            }
        },
        mq9 = gq9.convertIntegrationFnToClass(xl0, uq9);

    function dq9(A) {
        let B = A.exception && A.exception.values && A.exception.values[0];
        return B && B.stacktrace && B.stacktrace.frames || []
    }

    function cq9(A) {
        return A.module || A.function ? `${A.module||"?"}/${A.function||"?"}` : "<unknown>"
    }
    vl0.Transaction = mq9
});