var HfA = E((KfA) => {
    Object.defineProperty(KfA, "__esModule", {
        value: !0
    });
    KfA.isObservable = void 0;
    var ScQ = I3(),
        VfA = l5();

    function jcQ(A) {
        return !!A && (A instanceof ScQ.Observable || VfA.isFunction(A.lift) && VfA.isFunction(A.subscribe))
    }
    KfA.isObservable = jcQ
});