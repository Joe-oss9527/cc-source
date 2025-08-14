var PJ1 = E((jb0) => {
    Object.defineProperty(jb0, "__esModule", {
        value: !0
    });
    var Sb0 = EA(),
        XZ9 = eq();

    function VZ9(A) {
        return (A || XZ9.getCurrentHub()).getScope().getTransaction()
    }
    var KZ9 = Sb0.extractTraceparentData;
    jb0.stripUrlQueryAndFragment = Sb0.stripUrlQueryAndFragment;
    jb0.extractTraceparentData = KZ9;
    jb0.getActiveTransaction = VZ9
});