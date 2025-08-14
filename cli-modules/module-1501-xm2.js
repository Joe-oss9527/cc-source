var xm2 = E((_m2) => {
    Object.defineProperty(_m2, "__esModule", {
        value: !0
    });
    _m2.getMachineId = void 0;
    var sD6 = W1("process"),
        Ft;
    _m2.getMachineId = Ft;
    switch (sD6.platform) {
        case "darwin":
            _m2.getMachineId = Ft = Um2().getMachineId;
            break;
        case "linux":
            _m2.getMachineId = Ft = qm2().getMachineId;
            break;
        case "freebsd":
            _m2.getMachineId = Ft = Rm2().getMachineId;
            break;
        case "win32":
            _m2.getMachineId = Ft = Sm2().getMachineId;
            break;
        default:
            _m2.getMachineId = Ft = km2().getMachineId
    }
});