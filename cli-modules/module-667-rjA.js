var rjA = E((r45, sjA) => {
    var r_Q = W1("node:assert"),
        {
            URLSerializer: ajA
        } = qV(),
        {
            isValidHeaderName: o_Q
        } = tK();

    function t_Q(A, B, Q = !1) {
        let Z = ajA(A, Q),
            D = ajA(B, Q);
        return Z === D
    }

    function e_Q(A) {
        r_Q(A !== null);
        let B = [];
        for (let Q of A.split(","))
            if (Q = Q.trim(), o_Q(Q)) B.push(Q);
        return B
    }
    sjA.exports = {
        urlEquals: t_Q,
        getFieldValues: e_Q
    }
});