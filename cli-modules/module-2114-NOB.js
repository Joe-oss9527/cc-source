var NOB = E((a78) => {
    var qOB = EOB(),
        n78 = $OB();
    a78.parse = function A(B, Q) {
        return new qOB(Q).parse(B)
    };
    a78.parseFragment = function A(B, Q, Z) {
        if (typeof B === "string") Z = Q, Q = B, B = null;
        return new qOB(Z).parseFragment(Q, B)
    };
    a78.serialize = function(A, B) {
        return new n78(A, B).serialize()
    }
});