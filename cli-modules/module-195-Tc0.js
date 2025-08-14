var Tc0 = E((Oc0) => {
    Object.defineProperty(Oc0, "__esModule", {
        value: !0
    });
    var Rc0 = EA();

    function lw9(A, B) {
        return Rc0.extractRequestData(A, {
            include: B
        })
    }

    function pw9(A, B, Q = {}) {
        return Rc0.addRequestDataToEvent(A, B, {
            include: Q
        })
    }
    Oc0.extractRequestData = lw9;
    Oc0.parseRequest = pw9
});