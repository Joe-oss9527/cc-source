var PT1 = E((Cm2) => {
    Object.defineProperty(Cm2, "__esModule", {
        value: !0
    });
    Cm2.execAsync = void 0;
    var _D6 = W1("child_process"),
        xD6 = W1("util");
    Cm2.execAsync = xD6.promisify(_D6.exec)
});