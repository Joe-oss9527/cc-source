var KP1 = E((ea2) => {
    Object.defineProperty(ea2, "__esModule", {
        value: !0
    });
    ea2.registerAdminService = uV6;
    ea2.addAdminServicesToServer = mV6;
    var ta2 = [];

    function uV6(A, B) {
        ta2.push({
            getServiceDefinition: A,
            getHandlers: B
        })
    }

    function mV6(A) {
        for (let {
                getServiceDefinition: B,
                getHandlers: Q
            }
            of ta2) A.addService(B(), Q())
    }
});