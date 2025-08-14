var tf0 = E((of0) => {
    Object.defineProperty(of0, "__esModule", {
        value: !0
    });
    var rf0 = EA();

    function WI9(A, B) {
        let Q = {
            sent_at: new Date().toISOString()
        };
        if (B) Q.dsn = rf0.dsnToString(B);
        let Z = A.map(JI9);
        return rf0.createEnvelope(Q, Z)
    }

    function JI9(A) {
        return [{
            type: "span"
        }, A]
    }
    of0.createSpanEnvelope = WI9
});