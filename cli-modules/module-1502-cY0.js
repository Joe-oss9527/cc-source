var cY0 = E((vm2) => {
    Object.defineProperty(vm2, "__esModule", {
        value: !0
    });
    vm2.normalizeType = vm2.normalizeArch = void 0;
    var rD6 = (A) => {
        switch (A) {
            case "arm":
                return "arm32";
            case "ppc":
                return "ppc32";
            case "x64":
                return "amd64";
            default:
                return A
        }
    };
    vm2.normalizeArch = rD6;
    var oD6 = (A) => {
        switch (A) {
            case "sunos":
                return "solaris";
            case "win32":
                return "windows";
            default:
                return A
        }
    };
    vm2.normalizeType = oD6
});