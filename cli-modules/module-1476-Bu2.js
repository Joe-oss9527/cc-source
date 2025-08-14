var Bu2 = E((eg2) => {
    Object.defineProperty(eg2, "__esModule", {
        value: !0
    });
    eg2._export = void 0;
    var tg2 = JQ(),
        jZ6 = z31();

    function yZ6(A, B) {
        return new Promise((Q) => {
            tg2.context.with(jZ6.suppressTracing(tg2.context.active()), () => {
                A.export(B, (Z) => {
                    Q(Z)
                })
            })
        })
    }
    eg2._export = yZ6
});