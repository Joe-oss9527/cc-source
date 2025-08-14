var Zk0 = E((VtB, Lm1) => {
    var Nm1 = /([()\][%!^"`<>&|;, *?])/g;

    function JtB(A) {
        return A = A.replace(Nm1, "^$1"), A
    }

    function XtB(A, B) {
        if (A = `${A}`, A = A.replace(/(?=(\\+?)?)\1"/g, "$1$1\\\""), A = A.replace(/(?=(\\+?)?)\1$/, "$1$1"), A = `"${A}"`, A = A.replace(Nm1, "^$1"), B) A = A.replace(Nm1, "^$1");
        return A
    }
    VtB.command = JtB;
    VtB.argument = XtB
});